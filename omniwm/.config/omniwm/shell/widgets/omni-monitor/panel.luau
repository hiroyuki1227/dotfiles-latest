-- SPDX-License-Identifier: GPL-2.0-only
-- Copyright (C) 2026 OmniNull — https://github.com/OmniNull/OmniWM

local look = require("../../lib/look")
local draw = require("./draw")

type Options = { look: string, warnAt: number, networkSpeed: boolean }
type Part = { key: string, title: string, color: string, bytes: (MemoryDetail) -> number }
type Tab = (Context, Options, number, number) -> (Element, Element?)

local panel = {}

local TRACK = draw.paint.track
local SHADE = "foreground/0.04"
local HERO = 150
local HUB = 34
local REACH = 38
local CHART = 72
local DIAL = 92
local TEMPERATURE_CEILING = 110
local RATE_FLOOR = 100000
local POWER_FLOOR = 10

local TABS = table.freeze({
    readout = table.freeze({ "cpu", "memory", "disk", "sensors" }),
    orbit = table.freeze({ "cpu", "memory", "disk", "sensors" }),
    trace = table.freeze({ "network", "cpu", "memory", "disk", "sensors" }),
} :: { [string]: { string } })
local WITH_NETWORK = table.freeze({ "cpu", "memory", "disk", "sensors", "network" })

local CHART_FILL = table.freeze({
    accent = "accent/0.55",
    warning = "warning/0.55",
    secondaryAccent = "secondaryAccent/0.55",
    tertiaryAccent = "tertiaryAccent/0.55",
} :: { [string]: string })

local TITLES = table.freeze({
    network = "Network", cpu = "CPU", memory = "Memory", disk = "Disk", sensors = "Sensors",
} :: { [string]: string })

local PARTS: { Part } = table.freeze({
    { key = "app", title = "App", color = "accent", bytes = function(detail: MemoryDetail): number
        return detail.app
    end },
    { key = "wired", title = "Wired", color = "secondaryAccent", bytes = function(detail: MemoryDetail): number
        return detail.wired
    end },
    { key = "compressed", title = "Compressed", color = "tertiaryAccent", bytes = function(detail: MemoryDetail): number
        return detail.compressed
    end },
    { key = "cache", title = "Cache", color = "secondaryForeground/0.35", bytes = function(detail: MemoryDetail): number
        return detail.cache
    end },
})

local function numbered(prefix: string, count: number): { string }
    local keys = table.create(count, "")
    for index = 1, count do
        keys[index] = prefix .. index
    end
    return table.freeze(keys)
end

local CORE_KEYS = numbered("core", 64)
local ROW_KEYS = numbered("row", 8)
local DEVICE_KEYS = numbered("device", 8)
local FAN_KEYS = numbered("fan", 4)

local SELECT: { [string]: (Context, Event) -> () } = {}
for id in TITLES do
    SELECT[id] = function(next: Context, _: Event)
        next.state.tab = id
    end
end
table.freeze(SELECT)

local function quantize(value: number): number
    return math.round(value * 2) / 2
end

local function heat(percent: number, options: Options): string
    if percent >= options.warnAt then
        return "warning"
    end
    if percent >= 60 then
        return "accent"
    end
    if percent >= 30 then
        return "accent/0.65"
    end
    if percent >= 10 then
        return "accent/0.35"
    end
    return TRACK
end

local function caption(text: string): Element
    return look.text{ text = text, size = 11, color = "secondaryForeground" }
end

local function big(text: string, color: string?, size: number?): Element
    return look.text{ text = text, size = size or 30, weight = "semibold", style = "rounded",
        color = color or "foreground" }
end

local function spacer(): Element
    return ui.box{ grow = 1, h = 1 }
end

local function centered(inner: number, ...: Element): Element
    local row: Props = { w = inner, spacer() }
    for index = 1, select("#", ...) do
        row[#row + 1] = select(index, ...)
        row[#row + 1] = spacer()
    end
    return ui.row(row)
end

local function title(inner: number, left: Element, right: Element): Element
    return ui.row{ key = "title", w = inner, left, spacer(), right }
end

local function line(key: string, label: string, value: string, inner: number, dot: string?): Element
    local row: Props = { key = key, w = inner, gap = 8 }
    if dot then
        row[1] = ui.box{ w = 8, h = 8, radius = 4, fill = dot }
    end
    row[#row + 1] = look.text{ text = label, size = 13, grow = 1 }
    row[#row + 1] = look.text{ text = value, size = 13, weight = "medium", style = "rounded" }
    return ui.row(row)
end

local function meterLine(key: string, label: string, value: string, fraction: number, color: string,
    inner: number): Element
    return ui.column{ key = key, w = inner, gap = 5, center = false,
        line("line", label, value, inner),
        ui.progress{ value = math.clamp(fraction, 0, 1), w = inner, h = 4, radius = 2, fill = TRACK, color = color } }
end

local function card(key: string, width: number, ...: Element): Element
    return look.group({ key = key, w = width, gap = 10, ... })
end

local function waiting(width: number): Element
    return card("waiting", width,
        look.text{ text = "Collecting the first sample…", size = 13, color = "secondaryForeground" })
end

local function tabBar(tabs: { string }, current: string, width: number): Element
    local gap = 4
    local each = math.floor((width - gap * (#tabs - 1)) / #tabs)
    local row: Props = { key = "tabs", w = width, gap = gap }
    for _, id in tabs do
        local active = id == current
        row[#row + 1] = ui.stack{ key = id, w = each, h = 26, radius = look.radius(8),
            fill = if active then "foreground/0.10" else nil, hover = look.hover, cursor = "pointer",
            pressScale = 0.97, onClick = SELECT[id],
            look.text{ text = TITLES[id], size = 12, weight = if active then "semibold" else "medium",
                color = if active then "foreground" else "secondaryForeground" } }
    end
    return ui.row(row)
end

local function chart(series: any, top: number, color: string, inner: number): Element
    return ui.stack{ key = "history", w = inner, h = CHART, radius = 6, fill = SHADE,
        draw.trace("area", series, top, inner, CHART, CHART_FILL[color]) }
end

local function mirrored(upper: Element, lower: Element, inner: number): Element
    return ui.column{ key = "history", w = inner, gap = 0, radius = 6, fill = SHADE,
        upper, ui.box{ key = "midline", w = inner, h = 1, fill = TRACK }, lower }
end

local spokeTracks: { [number]: string } = {}

local function spokeTrack(count: number): string
    local d = spokeTracks[count]
    if d == nil then
        local parts = table.create(count, "")
        local middle = HERO / 2
        for index = 1, count do
            local turn = (index - 1) / count * 2 * math.pi
            local x, y = math.sin(turn), -math.cos(turn)
            parts[index] = string.format("M%.1f %.1f L%.1f %.1f", middle + HUB * x, middle + HUB * y,
                middle + (HUB + REACH) * x, middle + (HUB + REACH) * y)
        end
        d = table.concat(parts, " ")
        spokeTracks[count] = d
    end
    return d
end

local function cores(count: number): string
    return string.format("%d cores", count)
end

local function spokes(ctx: Context, values: { number }, total: number, options: Options): Element
    local count = math.min(#values, #CORE_KEYS)
    local thickness = math.clamp(math.floor(math.pi * HUB / math.max(count, 1)), 2, 6)
    local stack: Props = { key = "spokes", w = HERO, h = HERO,
        ui.path{ key = "tracks", w = HERO, h = HERO, viewBox = { 0, 0, HERO, HERO }, d = spokeTrack(count),
            border = TRACK, borderWidth = thickness } }
    for index = 1, count do
        local percent = values[index]
        local turn = (index - 1) / count
        local length = quantize(math.max(REACH * percent / 100, thickness))
        local reach = HUB + length / 2
        local rotate = turn * 360 - 90
        local quarter = math.abs(rotate) % 180 == 90
        stack[#stack + 1] = ui.box{ key = CORE_KEYS[index], w = if quarter then thickness else length,
            h = if quarter then length else thickness, radius = thickness / 2, fill = heat(percent, options),
            rotate = rotate, dx = quantize(reach * math.sin(turn * 2 * math.pi)),
            dy = quantize(-reach * math.cos(turn * 2 * math.pi)) }
    end
    stack[#stack + 1] = ui.column{ key = "center", gap = 0,
        big(draw.percent(ctx, total), if total >= options.warnAt then "warning" else nil, 22),
        caption(cores(count)) }
    return ui.stack(stack)
end

local function coreMap(values: { number }, options: Options, inner: number): Element
    local columns = 8
    local gap = 4
    local size = math.floor((inner - gap * (columns - 1)) / columns)
    local rows: { Props } = {}
    for index = 1, math.min(#values, #CORE_KEYS) do
        local percent = values[index]
        local slot = (index - 1) // columns + 1
        local row = rows[slot]
        if row == nil then
            row = { key = ROW_KEYS[slot], gap = gap }
            rows[slot] = row
        end
        local fill = heat(percent, options)
        row[#row + 1] = ui.stack{ key = CORE_KEYS[index], w = size, h = 24, radius = look.radius(6), fill = fill,
            look.text{ text = tostring(percent), size = 10, weight = "semibold", style = "rounded",
                color = if fill == "accent" then "accentForeground" else "foreground" } }
    end
    local grid: Props = { key = "cores", w = inner, gap = gap, center = false }
    for slot, row in rows do
        grid[slot] = ui.row(row)
    end
    return ui.column(grid)
end

local function cpuTab(ctx: Context, options: Options, width: number, inner: number): (Element, Element?)
    local detail = ctx.data.cpuDetail
    if detail == nil then
        return waiting(width), nil
    end
    local total = detail.user + detail.system
    local hot = if total >= options.warnAt then "warning" else nil
    local hero
    if options.look == "orbit" then
        hero = card("hero", width, centered(inner, spokes(ctx, detail.cores, total, options)))
    elseif options.look == "trace" then
        local series = draw.track(ctx, "cpuDetail", total)
        hero = card("hero", width, title(inner, big(draw.percent(ctx, total), hot, 24), caption(cores(#detail.cores))),
            chart(series, 100, draw.cpuColor(total, options), inner))
    else
        hero = card("hero", width, title(inner, big(draw.percent(ctx, total), hot), caption(cores(#detail.cores))),
            coreMap(detail.cores, options, inner))
    end
    local load = detail.load
    local loads = if #load == 3 then string.format("%s  %s  %s", ctx.format.number(load[1], 2),
        ctx.format.number(load[2], 2), ctx.format.number(load[3], 2)) else draw.NONE
    return hero, card("rows", width,
        meterLine("user", "User", draw.percent(ctx, detail.user), detail.user / 100, draw.colors.cpu, inner),
        meterLine("system", "System", draw.percent(ctx, detail.system), detail.system / 100, "tertiaryAccent", inner),
        line("idle", "Idle", draw.percent(ctx, detail.idle), inner),
        line("load", "Load average", loads, inner))
end

local function donut(ctx: Context, detail: MemoryDetail, used: number): Element
    local stack: Props = { key = "donut", w = HERO, h = HERO,
        ui.path{ key = "track", w = HERO, h = HERO, viewBox = draw.VIEW, d = draw.donutTrack(), fill = TRACK,
            evenOdd = true } }
    local start = 0
    for _, part in PARTS do
        local sweep = math.clamp(math.round(part.bytes(detail) / detail.total * 100), 0, 100 - start)
        stack[#stack + 1] = ui.path{ key = part.key, w = HERO, h = HERO, viewBox = draw.VIEW,
            d = draw.segment(start, sweep), fill = part.color, evenOdd = true, opacity = if sweep >= 1 then 1 else 0 }
        start += sweep
    end
    stack[#stack + 1] = ui.column{ key = "center", gap = 0,
        big(draw.percent(ctx, used / detail.total * 100), nil, 22),
        caption("of " .. draw.size(ctx, detail.total)) }
    return ui.stack(stack)
end

local function composition(detail: MemoryDetail, inner: number): Element
    local gap = 2
    local row: Props = { key = "composition", w = inner, h = 10, gap = gap }
    local room = inner - gap * (#PARTS - 1)
    for _, part in PARTS do
        row[#row + 1] = ui.box{ key = part.key, w = quantize(math.max(part.bytes(detail) / detail.total * room, 0)),
            h = 10, radius = 2, fill = part.color }
    end
    return ui.stack{ key = "bar", w = inner, h = 10, radius = 3, fill = TRACK, ui.row(row) }
end

local function memoryTab(ctx: Context, options: Options, width: number, inner: number): (Element, Element?)
    local detail = ctx.data.memoryDetail
    if detail == nil or detail.total <= 0 then
        return waiting(width), nil
    end
    local used = detail.app + detail.wired + detail.compressed
    local ratio = used / detail.total * 100
    local share = draw.percent(ctx, ratio)
    local summary = caption(draw.size(ctx, used) .. " of " .. draw.size(ctx, detail.total))
    local hero
    if options.look == "orbit" then
        hero = card("hero", width, centered(inner, donut(ctx, detail, used)))
    elseif options.look == "trace" then
        local series = draw.track(ctx, "memoryDetail", ratio)
        hero = card("hero", width, title(inner, big(share, nil, 24), summary),
            chart(series, 100, draw.colors.memory, inner))
    else
        hero = card("hero", width, title(inner, big(share), summary), composition(detail, inner))
    end
    local rows: { Element } = {}
    for _, part in PARTS do
        rows[#rows + 1] = line(part.key, part.title, draw.size(ctx, part.bytes(detail)), inner, part.color)
    end
    rows[#rows + 1] = line("free", "Free", draw.size(ctx, detail.free), inner)
    local swap = detail.swap
    rows[#rows + 1] = line("swap", "Swap", if swap and swap.total > 0
        then draw.size(ctx, swap.used) .. " of " .. draw.size(ctx, swap.total) else draw.NONE, inner)
    local pressure = detail.pressure
    rows[#rows + 1] = meterLine("pressure", "Pressure", draw.percent(ctx, pressure), (pressure or 0) / 100,
        draw.colors.memory, inner)
    return hero, card("rows", width, table.unpack(rows))
end

local function rateColumn(ctx: Context, key: string, label: string, bytes: number?, color: string,
    width: number): Element
    return ui.column{ key = key, w = width, gap = 4, center = false,
        caption(label),
        big(draw.rate(ctx, bytes), nil, 22),
        ui.progress{ value = draw.logFraction(bytes), w = width, h = 4, radius = 2, fill = TRACK, color = color } }
end

local function dialColumn(key: string, label: string, fraction: number?, value: string, color: string): Element
    return ui.column{ key = key, gap = 2,
        draw.dial("dial", DIAL, fraction, color, draw.paint,
            look.text{ text = value, size = 13, weight = "semibold", style = "rounded" }),
        caption(label) }
end

local function diskTab(ctx: Context, options: Options, width: number, inner: number): (Element, Element?)
    local detail = ctx.data.diskActivity
    if detail == nil then
        return waiting(width), nil
    end
    local hero
    if options.look == "orbit" then
        hero = card("hero", width, centered(inner,
            dialColumn("read", "Read", draw.logFraction(detail.read), draw.rate(ctx, detail.read, true),
                draw.colors.read),
            dialColumn("write", "Write", draw.logFraction(detail.write), draw.rate(ctx, detail.write, true),
                draw.colors.write)))
    elseif options.look == "trace" then
        local reads = draw.track(ctx, "read", detail.read)
        local writes = draw.track(ctx, "write", detail.write)
        local top = math.max(draw.top(reads.values, RATE_FLOOR), draw.top(writes.values, RATE_FLOOR))
        hero = card("hero", width,
            title(inner, caption("Read  " .. draw.rate(ctx, detail.read)),
                caption("Write  " .. draw.rate(ctx, detail.write))),
            mirrored(draw.trace("upper", reads, top, inner, CHART / 2, CHART_FILL[draw.colors.read]),
                draw.trace("lower", writes, top, inner, CHART / 2, CHART_FILL[draw.colors.write], true), inner))
    else
        local half = (inner - 12) / 2
        hero = card("hero", width, ui.row{ key = "rates", w = inner, gap = 12,
            rateColumn(ctx, "read", "Read", detail.read, draw.colors.read, half),
            rateColumn(ctx, "write", "Write", detail.write, draw.colors.write, half) })
    end
    local rows: { Element } = {}
    for index = 1, math.min(#detail.devices, #DEVICE_KEYS) do
        local device = detail.devices[index]
        rows[index] = line(DEVICE_KEYS[index], device.name .. (if device.internal then "  Internal" else "  External"),
            "R " .. draw.rate(ctx, device.read) .. "  W " .. draw.rate(ctx, device.write), inner)
    end
    if #rows == 0 then
        rows[1] = line("none", "Disks", draw.NONE, inner)
    end
    return hero, card("rows", width, table.unpack(rows))
end

local function temperatureDial(ctx: Context, key: string, label: string, celsius: number?, color: string): Element
    return dialColumn(key, label, if celsius then celsius / TEMPERATURE_CEILING else nil, draw.celsius(ctx, celsius),
        color)
end

local function sensorsTab(ctx: Context, options: Options, width: number, inner: number): (Element, Element?)
    local detail = ctx.data.sensors
    if detail == nil then
        return waiting(width), nil
    end
    local cpuTemperature: number?, gpuTemperature: number? = ctx.select("thermal", "cpu"), ctx.select("thermal", "gpu")
    local hero
    if options.look == "orbit" then
        local cpuDial = temperatureDial(ctx, "cpu", "CPU", cpuTemperature, "secondaryAccent")
        local gpuDial = temperatureDial(ctx, "gpu", "GPU", gpuTemperature, "tertiaryAccent")
        local fan = detail.fans[1]
        local rpm: number?, maximum: number? = if fan then fan.rpm else nil, if fan then fan.max else nil
        hero = card("hero", width, if rpm and maximum and maximum > 0
            then centered(inner, dialColumn("fan", "Fan rpm", rpm / maximum,
                ctx.format.number(math.round(rpm / 10) * 10, 0), "accent"), cpuDial, gpuDial)
            else centered(inner, cpuDial, gpuDial))
    elseif options.look == "trace" then
        local series = draw.track(ctx, "power", detail.system)
        hero = card("hero", width, title(inner, big(draw.watts(ctx, detail.system, 1), nil, 24), caption("Mac power")),
            chart(series, draw.top(series.values, POWER_FLOOR), draw.colors.power, inner))
    else
        local adapter = detail.adapter
        hero = card("hero", width, title(inner, big(draw.watts(ctx, detail.system, 1)),
            caption(if adapter then "Adapter " .. draw.watts(ctx, adapter, 0) else "Mac power")))
    end
    local rows: { Element } = {}
    for index = 1, math.min(#detail.fans, #FAN_KEYS) do
        local fan = detail.fans[index]
        local rpm, maximum = fan.rpm, fan.max
        rows[index] = meterLine(FAN_KEYS[index], if #detail.fans > 1 then "Fan " .. index else "Fan",
            draw.rpm(ctx, rpm), if rpm and maximum and maximum > 0 then rpm / maximum else 0, "accent", inner)
    end
    rows[#rows + 1] = line("cpuTemperature", "CPU temperature", draw.celsius(ctx, cpuTemperature), inner)
    rows[#rows + 1] = line("gpuTemperature", "GPU temperature", draw.celsius(ctx, gpuTemperature), inner)
    rows[#rows + 1] = line("system", "Mac power", draw.watts(ctx, detail.system, 1), inner)
    rows[#rows + 1] = line("adapter", "Adapter", draw.watts(ctx, detail.adapter, 1), inner)
    return hero, card("rows", width, table.unpack(rows))
end

local function networkTab(ctx: Context, options: Options, width: number, inner: number): (Element, Element?)
    local history = ctx.data.networkHistory
    if history == nil then
        return waiting(width), nil
    end
    local down: number?, up: number? = history.down[#history.down], history.up[#history.up]
    local hero
    if options.look == "orbit" then
        hero = card("hero", width, centered(inner,
            dialColumn("down", "Download", draw.logFraction(down), draw.rate(ctx, down, true), draw.colors.download),
            dialColumn("up", "Upload", draw.logFraction(up), draw.rate(ctx, up, true), draw.colors.upload)))
    elseif options.look == "trace" then
        local top = math.max(draw.top(history.down, draw.NETWORK_FLOOR), draw.top(history.up, draw.NETWORK_FLOOR))
        hero = card("hero", width,
            ui.row{ key = "title", w = inner, caption("↓ " .. draw.rate(ctx, down)), spacer(),
                caption("Scale " .. draw.rate(ctx, top)), spacer(), caption("↑ " .. draw.rate(ctx, up)) },
            mirrored(draw.wave("upper", history.down, #history.down, top, inner, CHART / 2,
                CHART_FILL[draw.colors.download]),
                draw.wave("lower", history.up, #history.up, top, inner, CHART / 2, CHART_FILL[draw.colors.upload], true),
                inner))
    else
        local half = (inner - 12) / 2
        hero = card("hero", width, ui.row{ key = "rates", w = inner, gap = 12,
            rateColumn(ctx, "down", "Download", down, draw.colors.download, half),
            rateColumn(ctx, "up", "Upload", up, draw.colors.upload, half) })
    end
    return hero, card("rows", width,
        line("down", "Download", draw.rate(ctx, down), inner, draw.colors.download),
        line("up", "Upload", draw.rate(ctx, up), inner, draw.colors.upload),
        line("received", "Received since startup", ctx.format.bytes(history.received, "file"), inner),
        line("sent", "Sent since startup", ctx.format.bytes(history.sent, "file"), inner))
end

local CONTENT = table.freeze({
    cpu = cpuTab,
    memory = memoryTab,
    disk = diskTab,
    sensors = sensorsTab,
    network = networkTab,
} :: { [string]: Tab })

function panel.render(ctx: Context, options: Options): Element
    local tabs = if options.look ~= "trace" and options.networkSpeed then WITH_NETWORK else TABS[options.look]
    local current: string? = ctx.state.tab
    local selected = if current ~= nil and table.find(tabs, current) ~= nil then current else tabs[1]
    local width = look.panelWidth("omni-monitor")
    local hero, rows = CONTENT[selected](ctx, options, width, width - 24)
    return look.panel(ctx, { w = width + 28, tabBar(tabs, selected, width), hero, rows })
end

return table.freeze(panel)
