-- SPDX-License-Identifier: GPL-2.0-only
-- Copyright (C) 2026 OmniNull — https://github.com/OmniNull/OmniWM

local look = require("../lib/look")
local draw = require("@self/draw")
local panel = require("@self/panel")

interval = draw.INTERVAL

local function options(ctx: Context)
    return draw.options(function(key)
        return ctx.select("settings", key)
    end)
end

function render(ctx: Context)
    local vertical = ctx.select("bar", "style", "vertical") == true
    local scale = look.scale(ctx)
    local props = draw.items(ctx, options(ctx), scale, vertical, draw.paint, look.text)
    props.gap = (if vertical then 6 else 8) * scale
    props.onClick = ui.popout
    props.pressScale = 0.96
    props.help = "Omni Monitor"
    return look.bar(ctx, props)
end

function popout(ctx: Context)
    return panel.render(ctx, options(ctx))
end
