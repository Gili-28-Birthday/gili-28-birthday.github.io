// Offline cache. Bump VERSION whenever any file changes, so phones pick up the new build.
const VERSION = 'gili-v133';
const FILES = ['./', './index.html', './art/arrow_down.webp', './art/arrow_left.webp', './art/arrow_right.webp', './art/arrow_up.webp', './art/cake.webp', './art/emoji_smile.webp', './art/emoji_wink.webp', './art/flag_1.webp', './art/flag_2.webp', './art/flag_3.webp', './art/flag_4.webp', './art/flag_5.webp', './art/flag_6.webp', './art/flame.webp', './art/garlic_edge.webp', './art/gg_arm.webp', './art/gg_dress.webp', './art/gg_leg.webp', './art/heart_coral.webp', './art/heart_lime.webp', './art/heart_pink.webp', './art/heart_yellow.webp', './art/king_laugh.webp', './art/king_smile.webp', './art/king_smug.webp', './art/king_wink.webp', './art/lt_bow.webp', './art/lt_cupcake.webp', './art/lt_flap.webp', './art/lt_pocket.webp', './art/lt_roses.webp', './art/lt_seal.webp', './art/lt_sealed.webp', './art/milk_dead.webp', './art/milk_evil.webp', './art/milk_hurt.webp', './art/milk_plain.webp', './art/mk_arena.webp', './art/mk_arena_wide.webp', './art/mk_crown.webp', './art/mk_drop.webp', './art/mk_idle.webp', './art/mk_ko.webp', './art/mk_ouch.webp', './art/mk_puddle.webp', './art/mk_splat.webp', './art/mk_star1.webp', './art/mk_star2.webp', './art/mk_weak.webp', './art/pf_camera.webp', './art/pf_low.webp', './art/pf_lowb.webp', './art/pf_ribbon.webp', './art/pf_up.webp', './art/pf_upb.webp', './art/rope.webp', './art/sh_box_dog.webp', './art/sh_box_lid.webp', './art/sh_dog.webp', './art/sh_dog_b.webp', './art/sh_dog_w.webp', './art/sh_floor.webp', './art/sh_gift.webp', './art/sh_lid_dog.webp', './art/sh_stand.webp', './art/sh_stand_a.webp', './art/shine.webp', './art/shine_swirl.webp', './art/stand.webp', './art/stand3d.webp', './candle_2.webp', './candle_8.webp', './dog_brown.webp', './dog_white.webp', './dolphin.mp3', './dolphin.webp', './dolphin_sh.webp', './fist.webp', './fist_strip.png', './food/banana.webp', './food/confit.webp', './food/coriander.webp', './food/corn.webp', './food/g0.webp', './food/g1.webp', './food/g10.webp', './food/g11.webp', './food/g12.webp', './food/g2.webp', './food/g3.webp', './food/g6.webp', './food/g7.webp', './food/g8.webp', './food/g9.webp', './garlic_icon.webp', './gift_body.webp', './gift_lid.webp', './gili_bite.webp', './gili_cut.webp', './gili_title.webp', './gili_win_head.webp', './gili_win_head_r.webp', './gili_yuck.webp', './goat.mp3', './goat.webp', './goat_sh.webp', './heart.mp3', './heart_icon.webp', './icon-180.png', './icon-512.png', './letter_icon.webp', './manifest.webmanifest', './mf_strip.png', './middle_finger.webp', './photo1.webp', './photo11.webp', './photo12.webp', './photo2.webp', './photo3.webp', './photo4.webp', './photo5.webp', './photo8.webp', './photo9.webp', './sfx/age_pop.mp3', './sfx/cake_on.mp3', './sfx/cake_out.mp3', './sfx/dog_brown.mp3', './sfx/dog_white.mp3', './sfx/fight_music.mp3', './sfx/game_bad_1.mp3', './sfx/game_bad_2.mp3', './sfx/game_bonus.mp3', './sfx/game_chomp.mp3', './sfx/game_lose.mp3', './sfx/game_splat.mp3', './sfx/game_start.mp3', './sfx/game_win.mp3', './sfx/garlic_slash.mp3', './sfx/gift_burst.mp3', './sfx/gift_open.mp3', './sfx/letter_open.mp3', './sfx/letter_write.mp3', './sfx/milk_open.mp3', './sfx/milk_punch.mp3', './sfx/milk_smash.mp3', './sfx/milk_win.mp3', './sfx/name_boing.mp3', './sfx/photo_tap.mp3', './sfx/sticker_02.wav', './sfx/sticker_03a.wav', './sfx/sticker_04b.wav', './sfx/sticker_05.wav', './sfx/sticker_07a.wav', './sfx/sticker_08a.wav', './sfx/sticker_10.wav', './sfx/theme.mp3', './sfx/zoo_dolphin.wav', './sfx/zoo_gate.mp3', './sfx/zoo_goat.wav', './sfx/zoo_toad.wav', './tamir_sticker.webp', './toad.mp3', './toad.webp', './toad_sh.webp', './tut_hand.webp', './zoo_bg.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// cache-first; anything fetched once (incl. Google Fonts) is kept for offline use
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // the page itself: network first (always newest when online), cache when offline
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
