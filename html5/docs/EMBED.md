**English** | [עברית](EMBED.he.md)

# Putting the player on a page

Replace `<tenant>` and `<channel>` with your ViewStream identifiers. You can also copy the embed code from **Embed & share** in Studio.

## Use the iframe by default

```html
<iframe src="https://player.viewstream.co.il/e/<tenant>/live/<channel>"
        allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="no-referrer-when-downgrade"
        style="aspect-ratio:16/9;width:100%;border:0"></iframe>
```

This is the recommended embed. ViewStream chooses the stream and the settings, so player updates and stream changes
reach your site without any change on your side.

**Vertical and square videos.** The player always shows the whole picture inside the iframe: a vertical (9:16) video in a
16:9 iframe gets bars at the sides, never a crop. To show a vertical video larger, give the iframe the video's shape, for
example `aspect-ratio:9/16;max-height:85vh` — the shape is in the API (`display.width`, `display.height`, `display.aspect`
on the video) and in its master playlist (`#EXT-X-SESSION-DATA` `com.viewstream.source` = `WxH`).

The path is `/e/<tenant>/live/<channel>`, `/e/<tenant>/vod/<video id>` or `/e/<tenant>/clip/<clip id>`.

| Query option | Meaning |
|---|---|
| `autoplay=1` | Start muted |
| `lang=he`, `en`, `ru` or `ar` | Player language |
| `config=<name>` | A named player configuration |
| `start=<seconds>` | Start position. Not for live |

## Player tag, when the page must talk to the player

When the page needs player events, open the [live channel example](../examples/live-channel.html) and copy its code. It looks up the tenant and channel through the Delivery API, then passes the published HLS URL to `embed.js`. Settings supplied by your page override the Studio configuration.

| Attribute | Meaning |
|---|---|
| `data-config` | A named player configuration |
| `data-skin` | A built-in skin (`classic`, `cinema`, `neon`, `glass`, `minimal`, `emoji`, `retro`, `round`) or a skin id from `/skins/` |
| `data-lang` | `he`, `en`, `ru` or `ar` |
| `data-autoplay="1"` with `data-muted="1"` | Autoplay. Browsers allow it only when muted |
| `data-aspect` | For example `16:9` |
| `data-shape` | `auto` (the video's own shape), `landscape` (16:9) or `portrait` (9:16); default: the player configuration |
| `data-width` | Maximum width in pixels |

The full list is in [OPTIONS.md](OPTIONS.md).

In an `<iframe>` (`https://player.viewstream.co.il/e/...`) the player fills the frame you give it and shows the whole
picture. To let the frame take the player's shape (16:9, 9:16, or the video's own for `auto`), add once per page:

```html
<script src="https://player.viewstream.co.il/embed-resize.js" async></script>
```

It listens for the player's `{type: "vs:shape", shape, aspect, width, height}` message. `?shape=` on the iframe link
chooses the shape for that frame.

## Events

Listen on the player's box or any parent, because the events bubble.

| Event | `detail` | When |
|---|---|---|
| `vs:ready` | `{player, engine}` | The player was created. `player` is a Video.js player |
| `vs:error` | `{error}` | The loader failed |
| `vs:config` | `{theme, config}` | The configuration was applied |
| `vs:cinema` | `{on}` | Cinema mode changed |

```js
document.addEventListener('vs:ready', function (e) {
  var player = e.detail.player;
  player.on('play', function () { /* ... */ });
});
```

Events only reach your page with the player tag. Inside an iframe they stay in the iframe.

Standard Video.js events such as `play`, `pause` and `ended` work. Please read from the player, and don't change its
source or settings from your page.

## Streams

Streams are delivered as HLS with fMP4 segments. ViewStream chooses the streaming format, so build nothing that depends
on it.

## Ads (VAST)

Ads are turned on and their tags are set in your player configuration in ViewStream Studio. Nothing is needed on your
page. The player handles:

- VAST 4.x and VMAP 1.0, including wrappers (up to 5 hops) and ad pods
- Pre-roll on live; pre-, mid- and post-roll on video and catch-up
- Skip offset, click-through, tracking pixels and VAST error codes
- MP4 video creatives
- Ad failures: if an ad fails or doesn't start in time, the content plays

The workbench's two VAST buttons use ViewStream demo ads so you can design the ad bar.

## Consent and viewing reports

The player reports viewing to ViewStream. Keep this on in production, because your statistics depend on it. Only a
hashed, anonymous viewer ID is used, and none without consent.
