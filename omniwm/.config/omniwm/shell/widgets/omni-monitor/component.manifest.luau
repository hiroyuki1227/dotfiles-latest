-- SPDX-License-Identifier: GPL-2.0-only
-- Copyright (C) 2026 OmniNull — https://github.com/OmniNull/OmniWM

return {
    name = "omni-monitor",
    version = "1.0.0",
    license = "GPL-2.0-only",
    title = "Omni Monitor",
    summary = "CPU, memory, network, disk and power in three looks: Readout, Orbit and Trace.",
    description = "A bar item with a detailed popout. Readout shows numbers with thin meters and a core map, Orbit shows nested rings with core spokes, a memory donut and dials, and Trace shows a filled wave with mirrored download and upload charts. Each part reads only the data it shows.",
    author = "OmniNull",
    category = "System",
    tags = { "cpu", "memory", "network", "disk", "sensors", "monitor" },
    minOmniWM = "0.9.5",
    icon = "gauge.with.needle",
    previews = {
        "readout-bar.png",
        "readout-cpu.png",
        "orbit-bar.png",
        "orbit-cpu.png",
        "orbit-memory.png",
        "trace-bar.png",
        "trace-network.png",
    },
    views = { "compact", "expanded" },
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
