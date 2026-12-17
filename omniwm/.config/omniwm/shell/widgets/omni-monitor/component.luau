-- SPDX-License-Identifier: GPL-2.0-only
-- Copyright (C) 2026 OmniNull — https://github.com/OmniNull/OmniWM

local draw = require("@self/draw")

local function options(ctx: Context)
    local values = (ctx.instance :: ComponentInstance).options
    return draw.options(function(key)
        return values[key]
    end)
end

local function compact(ctx: Context)
    local props = (ctx.view and ctx.view.props) or {}
    local items = draw.items(ctx, options(ctx), 1, false, draw.island, ui.text)
    table.insert(items, 2, ui.box{ key = "notch", w = props.notchGap or 0, h = 1 })
    items.gap = 8
    items.pad = 6
    return ui.row(items)
end

local function expanded(ctx: Context)
    local props = (ctx.view and ctx.view.props) or {}
    local items = draw.items(ctx, options(ctx), 2, false, draw.island, ui.text)
    items.key = "overview"
    items.gap = 20
    return ui.column{ gap = 12, dy = props.top or 0, align = "top",
        ui.text{ key = "title", text = "Omni Monitor", size = 13, color = draw.island.caption },
        ui.row(items) }
end

return { views = { compact = compact, expanded = expanded } }
