const V='middlec-v2';
const CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "img/biscuit-bow.png", "img/biscuit-breathe.png", "img/biscuit-cheer.png", "img/biscuit-clap.png", "img/biscuit-conduct.png", "img/biscuit-fist.png", "img/biscuit-foot.png", "img/biscuit-guitar.png", "img/biscuit-headphones.png", "img/biscuit-hum.png", "img/biscuit-jump.png", "img/biscuit-listen.png", "img/biscuit-munch.png", "img/biscuit-oops.png", "img/biscuit-piano.png", "img/biscuit-point.png", "img/biscuit-reading.png", "img/biscuit-rock.png", "img/biscuit-sheet.png", "img/biscuit-sing.png", "img/biscuit-sleep.png", "img/biscuit-staffcard.png", "img/biscuit-stopwatch.png", "img/biscuit-think.png", "img/biscuit-thumbs.png", "img/biscuit-trophy.png", "img/biscuit-tune.png", "img/biscuit-wave.png", "img/icon-abc.png", "img/icon-beat.png", "img/icon-brain.png", "img/icon-calendar.png", "img/icon-check.png", "img/icon-chord.png", "img/icon-clef.png", "img/icon-drum.png", "img/icon-ear.png", "img/icon-eye.png", "img/icon-flame.png", "img/icon-fork.png", "img/icon-fretboard.png", "img/icon-guitar.png", "img/icon-hand.png", "img/icon-headphones.png", "img/icon-headstock.png", "img/icon-heart.png", "img/icon-keyboard.png", "img/icon-lengths.png", "img/icon-lock.png", "img/icon-lungs.png", "img/icon-metronome.png", "img/icon-mic.png", "img/icon-middlec.png", "img/icon-more.png", "img/icon-note.png", "img/icon-notes.png", "img/icon-piano.png", "img/icon-pick.png", "img/icon-sing.png", "img/icon-speaker.png", "img/icon-sprout.png", "img/icon-staff.png", "img/icon-staffup.png", "img/icon-star.png", "img/icon-stopwatch.png", "img/icon-tab.png", "img/icon-trophy.png", "img/icon-wave.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // app files: serve cached copy instantly, refresh in background
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
      const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit);
      return hit||net;
    }));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
  }
});
