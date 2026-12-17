# Omni Monitor

Omni Monitor puts CPU, memory, network, disk and power readings in your OmniShell bar. Choose Readout, Orbit or Trace, then click the item to see the details.

This Luau widget uses the readings built into [OmniWM](https://github.com/OmniNull/OmniWM) 0.9.5 or later. It runs without a helper app and asks for no network, file or clipboard access.

## Previews

| Look | Bar | Details |
| --- | --- | --- |
| Readout | ![CPU at 3% and memory at 45%, each with a thin meter](previews/readout-bar.png) | [CPU load across 14 cores](previews/readout-cpu.png) |
| Orbit | ![Two rings with CPU at 7%](previews/orbit-bar.png) | [CPU spokes](previews/orbit-cpu.png) · [Memory usage and pressure](previews/orbit-memory.png) |
| Trace | ![Download wave at 2.8 KB/s](previews/trace-bar.png) | [Download and upload on a shared scale](previews/trace-network.png) |

## Looks

| Look | Bar | Popout |
|---|---|---|
| **Readout** | Small captions and rounded figures, with optional thin meters. | Tabs for CPU, Memory, Disk and Sensors. The CPU tab has a Core Map with a tile for each core. |
| **Orbit** | CPU and memory as nested rings, with the percent beside them. | Core spokes for CPU, a donut for memory, and dials for disk speeds, fan and temperatures. |
| **Trace** | One filled wave, download by default, with the current value. | Tabs for Network, CPU, Memory, Disk and Sensors. Network shows download and upload mirrored about a midline; the other tabs chart their headline reading. |

On a vertical bar each look stacks its parts, with the figure under the caption, rings or wave.

Readout and Orbit can also show network speed, disk activity and power draw in the bar. With network speed on, their popouts add a Network tab. Trace shows one wave; choose download, upload, CPU or memory.

## Install and switch looks

Install **Omni Monitor** from **Community**, then add it to the bar in **Settings > Styles & Widgets > Bar** with **Add Widget…**. Select it there to change its options; **Look** switches between Readout, Orbit and Trace.

The same options can be set in `shell.luau`. Replace `default` with the profile you use:

```lua
return {
    profiles = {
        default = {
            trailing = { "volume", "omni-monitor" },
            widgets = {
                ["omni-monitor"] = { look = "orbit", networkSpeed = true },
            },
        },
    },
}
```

| Option | Default | Effect |
|---|---|---|
| `look` | `"readout"` | `"readout"`, `"orbit"` or `"trace"` |
| `cpu` | `true` | Show CPU (Readout, Orbit) |
| `memory` | `true` | Show memory (Readout, Orbit) |
| `networkSpeed` | `false` | Show download and upload speed, and add a Network tab (Readout, Orbit) |
| `disk` | `false` | Show disk read and write speed (Readout, Orbit) |
| `power` | `false` | Show the power the Mac draws (Readout, Orbit) |
| `meters` | `true` | Thin meters under the Readout figures |
| `number` | `true` | The percent beside the Orbit rings |
| `wave` | `"download"` | Trace's wave: `"download"`, `"upload"`, `"CPU"` or `"memory"` |
| `warnAt` | `90` | CPU percent at which CPU turns to the warning color, 50 to 100 |

The popout opens on the tab you last viewed. With Lake's island, add Omni Monitor as an island component: its compact view matches the bar item and its expanded view shows it larger.

## Data and cost

Each part reads only the data it shows, so OmniWM samples nothing else:

- **Bar:** `cpu`, and only `usedPercent` from `memoryDetail`, so swap and paging changes don't redraw it; `network`, `diskActivity` and `sensors` only when you turn those on, and only the fields shown. Trace reads `networkHistory` for its network wave.
- **Popout:** each tab reads its own group (`cpuDetail`, `memoryDetail`, `diskActivity`, `sensors` with `thermal`, or `networkHistory`) and only while that tab is showing.
- **Trace history:** the CPU and memory waves, and the charts on Trace's other tabs, take one sample per sampling interval: every 2 seconds, or the widget's own `interval` if you set a longer one. After a pause, such as a hidden bar or a closed tab, a chart that isn't flat starts again; a full, flat chart keeps its line. While a full chart stays flat, the widget stops following the clock and runs again only when the reading changes.

A changed reading updates two layers in the bar: a figure and its meter, ring or wave. When nothing the bar item reads has changed, it doesn't run. Styles whose bar helpers read the whole bar, such as Lefty, also run it when focus or workspaces change. There's no repeating animation. Colors come from your palette, so the widget follows light and dark mode, your accent color and your style.

The bar's memory percent and the Memory tab both come from `memoryDetail`: the bar shows its `usedPercent`, and the tab's headline adds up its own breakdown of app, wired and compressed memory.

`cpuDetail`, `memoryDetail`, `diskActivity` and `sensors` need OmniWM 0.9.5 or later. Fans, power and temperatures show "—" on Macs that don't report them.

## Credits and licence

The idea and the set of readings come from [Stats](https://github.com/exelban/stats) by Serhiy Mytrovtsiy, the open-source menu bar system monitor for macOS. Omni Monitor shares no code or artwork with it.

Omni Monitor is licensed under the GNU General Public License, version 2 only (`GPL-2.0-only`), the same licence as OmniWM. The licence text is the repository's [LICENSE](../../LICENSE), which Community includes in the package.
