**English** | [עברית](CHANGELOG.he.md)

# HTML5 Player SDK: changes

The player itself runs from `player.viewstream.co.il` and is updated by ViewStream. This file lists what changed in the
kit: its documents, examples, configurator and workbench, and the player options they describe. Each version is tagged
`html5-v<version>` in the public repository.

## 1.4.0 (2026-12-20)

Built against player 0.4.0 (Video.js 8.24.1), the same player as 1.3.0.

### New options

| Option | Where | Default | What it does |
|---|---|---|---|
| `controls.settings` | Player configuration; the configurator's **Settings gear** switch | on | The settings gear and its menu (speed, quality, subtitles, chapters). Off: no gear. With the `round` skin, its speed and subtitles buttons stay |
| `layout.shape` | Player configuration | `auto` | `auto`: the player takes the video's own shape. `landscape`: always 16:9. `portrait`: always 9:16. The picture is never cropped or stretched |
| `data-shape` | `embed.js` tag | the configuration's `layout.shape` | `auto`, `landscape` or `portrait`. It wins over `layout.shape`; `data-aspect` wins over it |
| `?shape=` | iframe link (`/e/…`) | the configuration's `layout.shape` | The shape for that frame |
| `data-fill="1"` | `embed.js` tag | off | The player fills the box given by `data-target`, whatever its shape. A video of another shape is shown whole, with bars |
| `guide_panel.enabled` | Player configuration | off | A handle on one edge of the player slides a panel with today's programmes of one channel over the picture. The programme on air is marked |
| `guide_panel.channel` | Player configuration | empty | The channel whose programmes are listed. Empty: the live channel being played. A video player needs a channel here |
| `guide_panel.title` | Player configuration | empty | Title on the handle and the panel, up to 40 characters. Empty: the player's own text |
| `guide_panel.side` | Player configuration | `left` | `left` or `right`: the edge the panel slides from |
| `skin`: `round` | Player configuration, `data-skin` | — | A new built-in skin |
| `embed-resize.js` | One `<script>` per page | — | Lets an iframe take the player's shape (16:9, 9:16, or the video's own for `auto`). It listens for the player's `{type: "vs:shape", shape, aspect, width, height}` message |
| `vs:captiontracks` | Player event | — | The set of subtitle tracks offered to the viewer changed |
| `player.vs.captionCues.state()` | Read-only player API | — | Each subtitle track with its check state: `pending`, `ok` (holds cues) or `empty` (not offered) |

Order when several shape settings are given: `data-aspect`, then `data-shape` or `?shape=`, then `layout.shape`,
then `auto`.

### Changed behaviour

- **Vertical and square videos are never cropped.** In an iframe the player fills the frame and shows the whole picture:
  a 9:16 video in a 16:9 iframe gets bars at the sides. On a page, an inline player takes the video's shape and a
  vertical picture is at most 85% of the screen height. The shape is in the API (`display.width`, `display.height`,
  `display.aspect` on the video) and in its master playlist (`#EXT-X-SESSION-DATA` `com.viewstream.source` = `WxH`).
- **`controls.captions`:** a subtitle track is offered only once the player has found at least one cue in it, so an
  empty track never shows a button.
- **`live.programme_bar`:** with the `round` skin the bar also shows how far into the programme the viewer is, the
  programme's length and the time left. While a seek into the recording loads, every skin keeps the last frame on
  screen instead of a black picture.
- **iframe embed codes** now carry `referrerpolicy="no-referrer-when-downgrade"`, so the player receives the full
  address of the page it is embedded in, not only the site. Copy your iframe code again to get it.
- **Tenant names:** the Delivery API also answers under the tenant's public name, and the player renews its playback
  token for long tenant names too.

### Changed in the kit

- **A live channel in the player tag: a different method.** The kit no longer builds a fixed stream address from
  `cdn_hostname` (`https://<cdn-host>/live/<tenant>/<channel>/master.m3u8`). The live channel example, the
  configurator's **My channel** and the code they let you copy now look the channel up in the Delivery API and pass its
  published playback address to `embed.js` unchanged, so a stream change on ViewStream's side needs no change on your
  page.
  - New file `examples/live-source.js`, used by the example and by the copied code: `VSLiveExample.load(tenant,
    channel)`, `VSLiveExample.mount(tenant, channel, attributes, options)` and `VSLiveExample.snippet(…)`.
  - Your page's origin must be allowed to read the site's Delivery API: add its exact origin in the site's **Headless**
    settings in Studio. For local tests, add your localhost origin and port.
  - A page that still uses a fixed stream address keeps playing.
- `VSExamples.tenantConfig` was removed from `examples/examples.js`. It served the examples only.
- The configurator: the **Settings gear** switch; **Connect my tenant** loads your channel; the form column no longer
  spills over the player on narrow screens.
- The workbench keeps your tenant's settings for design previews that are not live.
- `reference/vs-vjs.reference.css` is refreshed from the current player, with the class names of the settings gear,
  the guide panel, the `round` skin and the shape rules.
- Every document the kit ships is also in Hebrew (`*.he.md`, `examples/he/`), and this file is new.
- `docs/OPTIONS.md`, `docs/EMBED.md` and `docs/TENANT-AND-CONFIG.md` describe all of the above.

### Upgrading from 1.3.0

- Your theme file keeps working. If you style the player closely, check the new elements in the workbench: the settings
  gear, the guide panel and the bars beside a vertical video.
- Copy your iframe codes again (the referrer policy), and change a live channel's player tag to the
  `examples/live-channel.html` method.

## Earlier versions

1.0.1, 1.1.0, 1.2.0 and 1.3.0 were published on 2026-11-12, tagged `html5-v1.0.1` to `html5-v1.3.0`.
