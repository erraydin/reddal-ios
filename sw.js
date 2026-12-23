const version="2514a2ba0ad363b7",files=["180.png","192.png","512.png","app.js","exercises/adductor-rock-backs.gif","exercises/ankle-circles.gif","exercises/ankle-rocks.gif","exercises/arm-circles.gif","exercises/arm-crossovers.gif","exercises/arnold-press.gif","exercises/bear-crawl.gif","exercises/bear-plank.gif","exercises/biceps-curl.gif","exercises/bicycle-crunch.gif","exercises/bird-dog.gif","exercises/bodyweight-good-mornings.gif","exercises/bulgarian-split-squat.gif","exercises/butt-kicks.gif","exercises/butterfly-stretch.gif","exercises/cat-cow.gif","exercises/chest-supported-dumbbell-row.gif","exercises/childs-pose.gif","exercises/cobra-stretch.gif","exercises/concentration-curl.gif","exercises/crab-walk.gif","exercises/cross-body-shoulder-stretch.gif","exercises/crunches.gif","exercises/dead-bug.gif","exercises/downward-dog.gif","exercises/dumbbell-calf-raise.gif","exercises/dumbbell-chest-press.gif","exercises/dumbbell-deadlift.gif","exercises/dumbbell-fly.gif","exercises/dumbbell-front-rack-carry.gif","exercises/dumbbell-hip-thrust.gif","exercises/dumbbell-kickback.gif","exercises/dumbbell-lunge.gif","exercises/dumbbell-pullover.gif","exercises/dumbbell-reverse-wrist-curl.gif","exercises/dumbbell-romanian-deadlift.gif","exercises/dumbbell-row.gif","exercises/dumbbell-shoulder-press.gif","exercises/dumbbell-shrug.gif","exercises/dumbbell-side-bend.gif","exercises/dumbbell-skull-crusher.gif","exercises/dumbbell-thruster.gif","exercises/dumbbell-upright-row.gif","exercises/dumbbell-wrist-curl.gif","exercises/farmers-walk.gif","exercises/figure-four-stretch.gif","exercises/flutter-kicks.gif","exercises/front-raises.gif","exercises/glute-squeeze.gif","exercises/goblet-squat.gif","exercises/hammer-curls.gif","exercises/heel-taps.gif","exercises/high-knees.gif","exercises/hollow-body-hold.gif","exercises/hollow-body-rock.gif","exercises/inchworm.gif","exercises/incline-dumbbell-press.gif","exercises/jumping-jacks.gif","exercises/knee-plank.gif","exercises/knee-side-plank.gif","exercises/kneeling-hip-flexor-stretch.gif","exercises/knees-to-chest.gif","exercises/lateral-neck-raise.gif","exercises/lateral-raises.gif","exercises/leg-raises.gif","exercises/leg-swings.gif","exercises/lying-spinal-twist.gif","exercises/marching-in-place.gif","exercises/mountain-climbers.gif","exercises/neck-extension.gif","exercises/neck-flexion.gif","exercises/neck-side-stretch.gif","exercises/ninety-ninety-hip-stretch.gif","exercises/oblique-crunch.gif","exercises/overhead-carry.gif","exercises/overhead-lat-side-bend.gif","exercises/overhead-triceps-extension.gif","exercises/overhead-triceps-stretch.gif","exercises/pigeon-stretch.gif","exercises/plank-jack.gif","exercises/plank-shoulder-tap.gif","exercises/plank-up-down.gif","exercises/plank.gif","exercises/rear-delt-fly.gif","exercises/renegade-row.gif","exercises/reverse-crunch.gif","exercises/reverse-plank.gif","exercises/russian-twists.gif","exercises/scap-push-ups.gif","exercises/seated-hamstring-stretch.gif","exercises/seated-knee-tuck.gif","exercises/seated-spinal-twist.gif","exercises/shoulder-blade-squeezes.gif","exercises/side-lunge-adductor-stretch.gif","exercises/side-plank-hip-dip.gif","exercises/side-plank-leg-raise.gif","exercises/side-plank.gif","exercises/single-leg-romanian-deadlift.gif","exercises/sit-up.gif","exercises/squat-to-stand.gif","exercises/standing-hamstring-stretch.gif","exercises/standing-knee-drive.gif","exercises/standing-quad-stretch.gif","exercises/step-jack.gif","exercises/suitcase-carry.gif","exercises/superman.gif","exercises/thoracic-rotations.gif","exercises/toe-touches.gif","exercises/v-up.gif","exercises/windshield-wipers.gif","exercises/wrist-extensor-stretch.gif","exercises/wrist-flexor-stretch.gif","exercises/zottman-curl.gif","index.html","manifest.webmanifest","run_countdown.wav","run_start.wav","sql-wasm-browser.wasm","style.css"];
const prefix = "reddal-ios-",
  name = prefix + version;
self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(name);
      for (let i = 0; i < files.length; i += 12)
        await cache.addAll(
          files
            .slice(i, i + 12)
            .map((f) => new Request(f, { cache: "reload" })),
        );
    })(),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== name) await caches.delete(key);
      await clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (
    request.method !== "GET" ||
    !request.url.startsWith(self.registration.scope)
  )
    return;
  event.respondWith(
    (async () =>
      (await (
        await caches.open(name)
      ).match(request.mode === "navigate" ? "index.html" : request)) ||
      fetch(request))(),
  );
});
