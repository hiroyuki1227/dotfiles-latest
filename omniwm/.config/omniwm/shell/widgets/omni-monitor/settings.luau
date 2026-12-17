-- SPDX-License-Identifier: GPL-2.0-only
-- Copyright (C) 2026 OmniNull — https://github.com/OmniNull/OmniWM

return {
    options = {
        look = {
            type = "choice",
            title = "Look",
            default = "readout",
            choices = { "readout", "orbit", "trace" },
        },
        cpu = {
            type = "boolean",
            title = "Show CPU",
            default = true,
        },
        memory = {
            type = "boolean",
            title = "Show memory",
            default = true,
        },
        networkSpeed = {
            type = "boolean",
            title = "Show network speed",
            default = false,
        },
        disk = {
            type = "boolean",
            title = "Show disk activity",
            default = false,
        },
        power = {
            type = "boolean",
            title = "Show power draw",
            default = false,
        },
        meters = {
            type = "boolean",
            title = "Readout: thin meters",
            default = true,
        },
        number = {
            type = "boolean",
            title = "Orbit: show the percent",
            default = true,
        },
        wave = {
            type = "choice",
            title = "Trace: wave",
            default = "download",
            choices = { "download", "upload", "CPU", "memory" },
        },
        warnAt = {
            type = "number",
            title = "CPU warning at (%)",
            default = 90,
            min = 50,
            max = 100,
            step = 5,
        },
    },
}
