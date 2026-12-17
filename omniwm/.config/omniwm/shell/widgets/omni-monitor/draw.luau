-- SPDX-License-Identifier: GPL-2.0-only
-- Copyright (C) 2026 OmniNull — https://github.com/OmniNull/OmniWM

export type Options = {
    look: string,
    cpu: boolean,
    memory: boolean,
    networkSpeed: boolean,
    disk: boolean,
    power: boolean,
    meters: boolean,
    number: boolean,
    wave: string,
    warnAt: number,
}

export type Paint = { text: string, caption: string, track: string }

export type Series = {
    values: { number },
    count: number,
    at: number,
    step: number?,
    run: number,
    version: number,
    d: string?,
    viewBox: { number }?,
    drawnVersion: number,
    drawnWidth: number,
    drawnHeight: number,
    drawnTop: number,
    drawnHanging: boolean,
}

type Text = (TextProps) -> Element
type Ring = { value: number?, color: string }
type Reading = { key: string, caption: string, text: string, fraction: number?, color: string?, textColor: string? }
type Pair = { key: string, caption: string, first: string, second: string, reserve: string }

local draw = {}

local SAMPLES = 31
local INTERVAL = 2
local TAU = 2 * math.pi
local NONE = "—"
local EMPTY = table.freeze({} :: { number })
local VIEW = table.freeze({ 0, 0, 24, 24 })
local RINGS = table.freeze({ table.freeze({ 11.5, 8.5 }), table.freeze({ 7.25, 4.25 }) })
local DIAL = table.freeze({ 11.5, 9 })
local DONUT = table.freeze({ 11.5, 7.5 })
local DIAL_START = -0.375
local DIAL_SWEEP = 0.75
local RING_KEYS = table.freeze({ "ring1", "ring2" })
local RATE_UNITS = table.freeze({ "KB/s", "MB/s", "GB/s", "TB/s" })
local SHORT_UNITS = table.freeze({ "K", "M", "G", "T" })
local NETWORK_FLOOR = 10000

local DEFAULTS = table.freeze({
    look = "readout",
    cpu = true,
    memory = true,
    networkSpeed = false,
    disk = false,
    power = false,
    meters = true,
    number = true,
    wave = "download",
    warnAt = 90,
} :: { [string]: any })

local LOOKS = table.freeze({ readout = true, orbit = true, trace = true } :: { [string]: boolean })
local WAVES = table.freeze({ download = true, upload = true, CPU = true, memory = true } :: { [string]: boolean })

local WAVE_FILL = table.freeze({
    accent = "accent/0.7",
    warning = "warning/0.7",
    secondaryAccent = "secondaryAccent/0.7",
    tertiaryAccent = "tertiaryAccent/0.7",
} :: { [string]: string })

draw.SAMPLES = SAMPLES
draw.INTERVAL = INTERVAL
draw.VIEW = VIEW
draw.NONE = NONE
draw.NETWORK_FLOOR = NETWORK_FLOOR
draw.defaults = DEFAULTS

draw.paint = table.freeze({
    text = "foreground",
    caption = "foreground",
    track = "foreground/0.12",
}) :: Paint

draw.island = table.freeze({
    text = "#ffffff",
    caption = "#a1a1aa",
    track = "#ffffff2e",
}) :: Paint

draw.colors = table.freeze({
    cpu = "accent",
    memory = "secondaryAccent",
    download = "accent",
    upload = "tertiaryAccent",
    read = "accent",
    write = "tertiaryAccent",
    power = "secondaryAccent",
}) :: { [string]: string }

function draw.options(read: (string) -> any): Options
    local options: { [string]: any } = {}
    for key, fallback in DEFAULTS do
        local value = read(key)
        options[key] = if type(value) == type(fallback) then value else fallback
    end
    if not LOOKS[options.look] then
        options.look = DEFAULTS.look
    end
    if not WAVES[options.wave] then
        options.wave = DEFAULTS.wave
    end
    return options :: any
end

function draw.cpuColor(value: number?, options: Options): string
    return if value ~= nil and value >= options.warnAt then "warning" else draw.colors.cpu
end

local percents: { [number]: string } = {}

function draw.percent(ctx: Context, value: number?): string
    if value == nil then
        return NONE
    end
    local whole = math.clamp(math.round(value), 0, 100)
    local text = percents[whole]
    if text == nil then
        text = ctx.format.percent(whole / 100)
        percents[whole] = text
    end
    return text
end

local function significant(value: number): (number, number)
    if value >= 99.5 then
        return math.round(value / 10) * 10, 0
    end
    if value >= 9.95 then
        return math.round(value), 0
    end
    local tenths = math.round(value * 10) / 10
    return tenths, if tenths > 0 and tenths < 10 then 1 else 0
end

local rates: { [number]: string } = {}

function draw.rate(ctx: Context, bytes: number?, short: boolean?): string
    if bytes == nil then
        return NONE
    end
    local value = math.max(bytes, 0) / 1000
    local unit = 1
    while value >= 995 and unit < #RATE_UNITS do
        value /= 1000
        unit += 1
    end
    local number, digits = significant(value)
    local key = (unit * 2 + (if short then 1 else 0)) * 100000 + math.round(number * 10)
    local text = rates[key]
    if text == nil then
        local formatted = ctx.format.number(number, digits)
        text = if short then formatted .. SHORT_UNITS[unit] else formatted .. " " .. RATE_UNITS[unit]
        rates[key] = text
    end
    return text
end

local wholeWatts: { [number]: string } = {}

function draw.watts(ctx: Context, value: number?, digits: number): string
    if value == nil then
        return NONE
    end
    if digits > 0 then
        return ctx.format.number(value, digits) .. " W"
    end
    local whole = math.round(value)
    local text = wholeWatts[whole]
    if text == nil then
        text = ctx.format.number(whole, 0) .. " W"
        wholeWatts[whole] = text
    end
    return text
end

function draw.rpm(ctx: Context, value: number?): string
    return if value == nil then NONE else ctx.format.number(math.round(value / 10) * 10, 0) .. " rpm"
end

function draw.celsius(ctx: Context, value: number?): string
    return if value == nil then NONE else ctx.format.number(value, 0) .. " °C"
end

function draw.size(ctx: Context, bytes: number?): string
    return if bytes == nil then NONE else ctx.format.bytes(bytes)
end

function draw.logFraction(bytes: number?): number
    if bytes == nil or bytes <= 1000 then
        return 0
    end
    return math.clamp(math.log10(bytes / 1000) / 6, 0, 1)
end

local function nice(value: number): number
    local power = 10 ^ math.floor(math.log10(value))
    local step = value / power
    return power * (if step <= 1 then 1 elseif step <= 2 then 2 elseif step <= 5 then 5 else 10)
end

function draw.top(values: { number }?, floor: number): number
    local top = floor
    for _, value in values or EMPTY do
        if value > top then
            top = value
        end
    end
    return nice(top)
end

function draw.series(state: { [string]: any }, name: string): Series
    local all = state.history
    if all == nil then
        all = {}
        state.history = all
    end
    local series: Series? = all[name]
    if series == nil then
        local created: Series = { values = table.create(SAMPLES, 0), count = 0, at = -math.huge, step = nil, run = 0,
            version = 0, d = nil, viewBox = nil, drawnVersion = -1, drawnWidth = 0, drawnHeight = 0, drawnTop = 0,
            drawnHanging = false }
        all[name] = created
        return created
    end
    return series
end

local function flat(series: Series): boolean
    return series.count == SAMPLES and series.run >= SAMPLES
end

local function push(series: Series, value: number, now: number)
    local gap = now - series.at
    if gap >= 0 and gap < INTERVAL then
        return
    end
    local step = series.step
    if gap < 0 or (step ~= nil and gap > 2 * step and not flat(series)) then
        series.count = 0
        series.run = 0
        step = nil
    elseif series.count > 0 and not flat(series) then
        step = gap
    end
    local values = series.values
    if series.count == SAMPLES then
        table.move(values, 2, SAMPLES, 1)
    else
        series.count += 1
    end
    local count = series.count
    series.run = if count > 1 and values[count - 1] == value then math.min(series.run + 1, SAMPLES) else 1
    values[count] = value
    series.step = step
    series.at = now
    series.version += 1
end

function draw.track(ctx: Context, name: string, value: number?): Series
    local series = draw.series(ctx.state, name)
    if value ~= nil and not (flat(series) and series.values[SAMPLES] == value) then
        push(series, value, ctx.data.seconds)
    end
    return series
end

local parts = table.create(SAMPLES + 2, "")

local function area(values: { number }, count: number, top: number, width: number, height: number,
    hanging: boolean): string
    local base = if hanging then 0 else height
    local shown = math.min(count, SAMPLES)
    if shown < 2 then
        return string.format("M0 %d L%d %d Z", base, width, base)
    end
    local first = count - shown
    local offset = SAMPLES - shown
    local step = width / (SAMPLES - 1)
    parts[1] = string.format("M%d %d", math.round(offset * step), base)
    for index = 1, shown do
        local level = math.round(math.clamp(values[first + index] / top, 0, 1) * height)
        parts[index + 1] = string.format("L%d %d", math.round((offset + index - 1) * step),
            if hanging then level else height - level)
    end
    parts[shown + 2] = string.format("L%d %d Z", width, base)
    return table.concat(parts, " ", 1, shown + 2)
end

function draw.wave(key: string, values: { number }?, count: number, top: number, w: number, h: number, color: string,
    hanging: boolean?): Element
    local width, height = math.round(w), math.round(h)
    return ui.path{ key = key, w = width, h = height, viewBox = { 0, 0, width * 2, height * 2 },
        d = area(values or EMPTY, if values then count else 0, top, width * 2, height * 2, hanging == true),
        fill = color }
end

function draw.trace(key: string, series: Series, top: number, w: number, h: number, color: string,
    hanging: boolean?): Element
    local width, height, hang = math.round(w), math.round(h), hanging == true
    local d, viewBox = series.d, series.viewBox
    if d ~= nil and viewBox ~= nil and series.drawnVersion == series.version and series.drawnWidth == width
        and series.drawnHeight == height and series.drawnTop == top and series.drawnHanging == hang
    then
        return ui.path{ key = key, w = width, h = height, viewBox = viewBox, d = d, fill = color }
    end
    local path = area(series.values, series.count, top, width * 2, height * 2, hang)
    local box = if viewBox ~= nil and viewBox[3] == width * 2 and viewBox[4] == height * 2 then viewBox
        else table.freeze({ 0, 0, width * 2, height * 2 })
    series.d, series.viewBox = path, box
    series.drawnVersion, series.drawnWidth, series.drawnHeight = series.version, width, height
    series.drawnTop, series.drawnHanging = top, hang
    return ui.path{ key = key, w = width, h = height, viewBox = box, d = path, fill = color }
end

function draw.fill(color: string): string
    return WAVE_FILL[color] or color
end

local function point(radius: number, turn: number): (number, number)
    return 12 + radius * math.sin(turn * TAU), 12 - radius * math.cos(turn * TAU)
end

local function circle(radius: number): string
    return string.format("M12 %.2f A%.2f %.2f 0 1 1 12 %.2f A%.2f %.2f 0 1 1 12 %.2f Z",
        12 - radius, radius, radius, 12 + radius, radius, radius, 12 - radius)
end

local function band(start: number, sweep: number, outer: number, inner: number, round: boolean): string
    if sweep >= 0.999 then
        return circle(outer) .. " " .. circle(inner)
    end
    local large = if sweep > 0.5 then 1 else 0
    local x0, y0 = point(outer, start)
    local x1, y1 = point(outer, start + sweep)
    local x2, y2 = point(inner, start + sweep)
    local x3, y3 = point(inner, start)
    if not round then
        return string.format("M%.2f %.2f A%.2f %.2f 0 %d 1 %.2f %.2f L%.2f %.2f A%.2f %.2f 0 %d 0 %.2f %.2f Z",
            x0, y0, outer, outer, large, x1, y1, x2, y2, inner, inner, large, x3, y3)
    end
    local cap = (outer - inner) / 2
    return string.format(
        "M%.2f %.2f A%.2f %.2f 0 %d 1 %.2f %.2f A%.2f %.2f 0 0 1 %.2f %.2f A%.2f %.2f 0 %d 0 %.2f %.2f A%.2f %.2f 0 0 1 %.2f %.2f Z",
        x0, y0, outer, outer, large, x1, y1, cap, cap, x2, y2, inner, inner, large, x3, y3, cap, cap, x0, y0)
end

local ringBands: { [number]: string } = {}
local ringTracks: { [number]: string } = {}
local dialBands: { [number]: string } = {}
local segments: { [number]: string } = {}
local dialTrack = band(DIAL_START, DIAL_SWEEP, DIAL[1], DIAL[2], true)
local donutTrack = circle(DONUT[1]) .. " " .. circle(DONUT[2])

local function whole(percent: number?): number
    return math.clamp(math.round(percent or 0), 0, 100)
end

function draw.ringBand(ring: number, percent: number?): string
    local shown = math.max(whole(percent), 1)
    local key = ring * 128 + shown
    local d = ringBands[key]
    if d == nil then
        local radii = RINGS[ring]
        d = band(0, shown / 100, radii[1], radii[2], true)
        ringBands[key] = d
    end
    return d
end

function draw.ringTrack(count: number): string
    local d = ringTracks[count]
    if d == nil then
        local paths: { string } = {}
        for index = 1, count do
            paths[#paths + 1] = circle(RINGS[index][1])
            paths[#paths + 1] = circle(RINGS[index][2])
        end
        d = table.concat(paths, " ")
        ringTracks[count] = d
    end
    return d
end

function draw.dialBand(fraction: number): string
    local percent = math.max(whole(fraction * 100), 1)
    local d = dialBands[percent]
    if d == nil then
        d = band(DIAL_START, DIAL_SWEEP * percent / 100, DIAL[1], DIAL[2], true)
        dialBands[percent] = d
    end
    return d
end

function draw.segment(start: number, sweep: number): string
    local shown = math.max(sweep, 1)
    local key = start * 128 + shown
    local d = segments[key]
    if d == nil then
        d = band(start / 100, shown / 100, DONUT[1], DONUT[2], false)
        segments[key] = d
    end
    return d
end

function draw.donutTrack(): string
    return donutTrack
end

function draw.emblem(key: string, size: number, rings: { Ring }, paint: Paint): Element
    local stack: Props = { key = key, w = size, h = size,
        ui.path{ key = "track", w = size, h = size, viewBox = VIEW, d = draw.ringTrack(#rings), fill = paint.track,
            evenOdd = true } }
    for index, ring in rings do
        local value = ring.value
        stack[index + 1] = ui.path{ key = RING_KEYS[index], w = size, h = size, viewBox = VIEW,
            d = draw.ringBand(index, value), fill = ring.color, evenOdd = true,
            opacity = if value ~= nil and value >= 0.5 then 1 else 0 }
    end
    return ui.stack(stack)
end

function draw.dial(key: string, size: number, fraction: number?, color: string, paint: Paint, center: Element): Element
    return ui.stack{ key = key, w = size, h = size,
        ui.path{ key = "track", w = size, h = size, viewBox = VIEW, d = dialTrack, fill = paint.track },
        ui.path{ key = "value", w = size, h = size, viewBox = VIEW, d = draw.dialBand(fraction or 0), fill = color,
            opacity = if fraction ~= nil and fraction >= 0.005 then 1 else 0 },
        center }
end

local valueWidths: { [number]: number } = {}

local function valueWidth(ctx: Context, size: number): number
    local width = valueWidths[size]
    if width == nil then
        local measured = ctx.format.measure(draw.percent(ctx, 100), { size = size, weight = "semibold" })
        width = math.ceil(measured)
        valueWidths[size] = width
    end
    return width
end

local function readingCell(ctx: Context, cell: Reading, s: number, vertical: boolean, meters: boolean, paint: Paint,
    text: Text): Element
    local size = (if vertical then 10 else 12) * s
    local value = text{ text = cell.text, size = size, weight = "semibold", style = "rounded",
        color = cell.textColor or paint.text, reserve = draw.percent(ctx, 100) }
    local caption = text{ text = cell.caption, size = (if vertical then 7 else 8.5) * s, weight = "medium",
        color = paint.caption }
    local fraction = cell.fraction
    if not meters or fraction == nil then
        return if vertical then ui.column{ key = cell.key, gap = s, caption, value }
            else ui.row{ key = cell.key, gap = 4 * s, caption, value }
    end
    local meter = ui.progress{ key = "meter", value = fraction, w = valueWidth(ctx, size), h = 2 * s, radius = s,
        fill = paint.track, color = cell.color }
    if vertical then
        return ui.column{ key = cell.key, gap = s, caption, value, meter }
    end
    return ui.row{ key = cell.key, gap = 4 * s, caption, ui.column{ gap = 2 * s, value, meter } }
end

local function pairCell(cell: Pair, s: number, vertical: boolean, paint: Paint, text: Text): Element
    local size = (if vertical then 8 else 9.5) * s
    local caption = text{ text = cell.caption, size = (if vertical then 7 else 8.5) * s, weight = "medium",
        color = paint.caption }
    local first = text{ text = cell.first, size = size, weight = "semibold", style = "rounded", color = paint.text,
        reserve = cell.reserve }
    local second = text{ text = cell.second, size = size, weight = "semibold", style = "rounded", color = paint.text,
        reserve = cell.reserve }
    if vertical then
        return ui.column{ key = cell.key, gap = 0, caption, first, second }
    end
    return ui.row{ key = cell.key, gap = 4 * s, caption, ui.column{ gap = 0, center = false, first, second } }
end

local function extras(ctx: Context, options: Options, s: number, vertical: boolean, paint: Paint, text: Text,
    items: { Element })
    if options.networkSpeed then
        items[#items + 1] = pairCell({ key = "network", caption = "NET",
            first = "↓ " .. draw.rate(ctx, ctx.select("network", "down"), vertical),
            second = "↑ " .. draw.rate(ctx, ctx.select("network", "up"), vertical),
            reserve = if vertical then "↓ 000K" else "↓ 000 KB/s" }, s, vertical, paint, text)
    end
    if options.disk then
        items[#items + 1] = pairCell({ key = "disk", caption = "DISK",
            first = "R " .. draw.rate(ctx, ctx.select("diskActivity", "read"), vertical),
            second = "W " .. draw.rate(ctx, ctx.select("diskActivity", "write"), vertical),
            reserve = if vertical then "W 000K" else "W 000 KB/s" }, s, vertical, paint, text)
    end
    if options.power then
        items[#items + 1] = readingCell(ctx, { key = "power", caption = "PWR",
            text = draw.watts(ctx, ctx.select("sensors", "system"), 0) }, s, vertical, false, paint, text)
    end
end

local function memoryPercent(ctx: Context): number?
    return ctx.select("memoryDetail", "usedPercent")
end

local function readout(ctx: Context, options: Options, s: number, vertical: boolean, paint: Paint, text: Text,
    items: { Element })
    if options.cpu then
        local cpu = ctx.data.cpu
        local color = draw.cpuColor(cpu, options)
        items[#items + 1] = readingCell(ctx, { key = "cpu", caption = "CPU", text = draw.percent(ctx, cpu),
            fraction = (cpu or 0) / 100, color = color, textColor = if color == "warning" then color else nil },
            s, vertical, options.meters, paint, text)
    end
    if options.memory then
        local memory = memoryPercent(ctx)
        items[#items + 1] = readingCell(ctx, { key = "memory", caption = "MEM", text = draw.percent(ctx, memory),
            fraction = (memory or 0) / 100, color = draw.colors.memory }, s, vertical, options.meters, paint, text)
    end
end

local function orbit(ctx: Context, options: Options, s: number, vertical: boolean, paint: Paint, text: Text,
    items: { Element })
    local rings: { Ring } = {}
    local lead: number? = nil
    if options.cpu then
        local cpu = ctx.data.cpu
        rings[#rings + 1] = { value = cpu, color = draw.cpuColor(cpu, options) }
        lead = cpu
    end
    if options.memory then
        local memory = memoryPercent(ctx)
        rings[#rings + 1] = { value = memory, color = draw.colors.memory }
        if not options.cpu then
            lead = memory
        end
    end
    if #rings == 0 then
        return
    end
    items[#items + 1] = draw.emblem("emblem", math.round(22 * s), rings, paint)
    if options.number then
        items[#items + 1] = text{ key = "lead", text = draw.percent(ctx, lead), size = (if vertical then 10 else 12) * s,
            weight = "semibold", style = "rounded", color = paint.text, reserve = draw.percent(ctx, 100) }
    end
end

local function trace(ctx: Context, options: Options, s: number, vertical: boolean, paint: Paint, text: Text,
    items: { Element })
    local rate = options.wave == "download" or options.wave == "upload"
    local w = if vertical then math.max(ctx.select("bar", "style", "height") - 10 * s, 12) else 34 * s
    local h = (if vertical then 12 else 16) * s
    local latest: number? = nil
    if rate then
        local history = ctx.data.networkHistory
        local values = if history == nil then nil elseif options.wave == "download" then history.down else history.up
        local count = if values then #values else 0
        latest = if values then values[count] else nil
        items[#items + 1] = draw.wave("wave", values, count, draw.top(values, NETWORK_FLOOR), w, h,
            draw.fill(draw.colors[options.wave]))
    else
        local cpu = options.wave == "CPU"
        local series = draw.track(ctx, if cpu then "cpu" else "memory", if cpu then ctx.data.cpu else memoryPercent(ctx))
        latest = if series.count > 0 then series.values[series.count] else nil
        items[#items + 1] = draw.trace("wave", series, 100, w, h,
            draw.fill(if cpu then draw.cpuColor(latest, options) else draw.colors.memory))
    end
    items[#items + 1] = text{ key = "label", size = (if vertical then 9 else 11.5) * s, weight = "semibold",
        style = "rounded", color = paint.text,
        text = if rate then draw.rate(ctx, latest, vertical) else draw.percent(ctx, latest),
        reserve = if not rate then draw.percent(ctx, 100) elseif vertical then "000K" else "000 KB/s" }
end

function draw.items(ctx: Context, options: Options, s: number, vertical: boolean, paint: Paint, text: Text): { Element }
    local items: { Element } = {}
    if options.look == "orbit" then
        orbit(ctx, options, s, vertical, paint, text, items)
        extras(ctx, options, s, vertical, paint, text, items)
    elseif options.look == "trace" then
        trace(ctx, options, s, vertical, paint, text, items)
    else
        readout(ctx, options, s, vertical, paint, text, items)
        extras(ctx, options, s, vertical, paint, text, items)
    end
    if #items == 0 then
        items[1] = ui.symbol{ key = "symbol", name = "gauge.with.needle", size = 14 * s, color = paint.text }
    end
    return items
end

return table.freeze(draw)
