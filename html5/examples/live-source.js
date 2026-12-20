/* The live example and its copyable integration use the same code. */
(function () {
  'use strict';

  async function loadLiveChannel(tenant, channel) {
    if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(tenant) || !/^[A-Za-z0-9_-]{1,64}$/.test(channel)) {
      throw new Error('Invalid tenant or channel.');
    }
    const endpoint = 'https://api.viewstream.co.il/s/v1/' + encodeURIComponent(tenant)
      + '/entities/channel/' + encodeURIComponent(channel) + '?o=' + encodeURIComponent(location.host);
    let response;
    try {
      response = await fetch(endpoint, { credentials: 'omit', redirect: 'error' });
    } catch {
      throw new Error('Channel lookup failed. Check the network and the page origin in the site’s Headless delivery settings.');
    }
    if (!response.ok) throw new Error('Channel lookup failed (HTTP ' + response.status + ').');
    const entity = await response.json();
    const p = entity && entity.playback;
    /* The name you start with is your tenant's technical id or its public name. The answer names both; the
       technical id is the one the player, the programme guide and the viewing reports use. */
    if (!p || entity.type !== 'channel' || entity.slug !== channel || typeof p.tenant !== 'string' ||
        !/^[a-z0-9][a-z0-9-]{0,63}$/.test(p.tenant) || (p.tenant !== tenant && p.public_name !== tenant) ||
        p.channel !== channel || p.kind !== 'live' || p.mode !== 'direct' || typeof p.src !== 'string') {
      throw new Error('Channel playback is unavailable.');
    }
    tenant = p.tenant;
    const uri = new URL(p.src);
    if (uri.protocol !== 'https:' || uri.username || uri.password || uri.port || uri.hash) {
      throw new Error('Invalid playback URL.');
    }
    return {tenant, channel, epg: {tenant, channel}, sources: [{src: p.src, type: 'application/x-mpegURL'}]};
  }

  async function mountLiveChannel(tenant, channel, attributes, options) {
    const live = await loadLiveChannel(tenant, channel);
    const tag = document.createElement('script');
    tag.src = 'https://player.viewstream.co.il/embed.js';
    Object.assign(tag.dataset, attributes);
    tag.dataset.options = JSON.stringify(Object.assign({}, options, live));
    document.body.appendChild(tag);
  }

  function snippet(tenant, channel, attrs, options) {
    function json(value) { return JSON.stringify(value).replace(/</g, '\\u003c'); }
    const args = [tenant, channel, Object.assign({target: '#player'}, attrs), options || {}].map(json).join(', ');
    return '<div id="player"></div>\n<script type="module">\n' + loadLiveChannel.toString()
      + '\n\n' + mountLiveChannel.toString() + '\n\ntry {\n  await mountLiveChannel(' + args
      + ');\n} catch (error) {\n  document.getElementById("player").textContent = error.message;\n}\n<\/script>';
  }

  window.VSLiveExample = {load: loadLiveChannel, mount: mountLiveChannel, snippet};
})();
