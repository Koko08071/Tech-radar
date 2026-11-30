(() => {
  const video = document.getElementById("radar-background-video");
  if (!video) return;
  const scene = video.parentElement;
  const credit = document.getElementById("daily-scenery-credit");
  const clips = [
    ["deep-star-map", "深空星图", 4851],
    ["lunar-libration", "月面天平动", 5195],
    ["solar-flare", "太阳活动区耀斑", 5387],
    ["stereo-flyby", "STEREO-A 飞越地球", 5136],
    ["antarctic-sea-ice", "南极海冰", 5163],
    ["carbon-dioxide", "全球温室气体", 5115],
    ["water-cycle", "全球水循环", 5087],
  ];
  const day = 86400000;
  const firstDay = Date.UTC(2026, 10, 30) / day;
  const shanghaiOffset = 8 * 3600000;
  const archived = location.pathname.match(/^\/archive\/(\d{4}-\d{2}-\d{2})(?:\.html)?\/?$/);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = new URLSearchParams(location.search).get("motion");
  let selected = null;
  let midnightTimer;

  function showPoster() {
    scene.classList.remove("radar-video-playing");
  }

  function sync() {
    const now = Date.now() + shanghaiOffset;
    const indexDay = archived ? Date.parse(archived[1]) / day : Math.floor(now / day);
    const index = ((indexDay - firstDay) % clips.length + clips.length) % clips.length;
    const [slug, title, sourceId] = clips[index];
    const file = "/assets/daily-motion/" + slug;
    if (slug !== selected) {
      selected = slug;
      video.pause();
      video.removeAttribute("src");
      video.load();
      showPoster();
      video.poster = file + ".jpg";
      document.documentElement.style.setProperty("--daily-scenery-photo", 'url("' + video.poster + '")');
      credit.href = "https://svs.gsfc.nasa.gov/" + sourceId + "/";
      credit.textContent = "背景影像 · " + title + " · NASA Scientific Visualization Studio";
    }
    const allowMotion = motion !== "off" && (motion === "on" || (!reduced.matches && !navigator.connection?.saveData));
    if (document.hidden || !allowMotion) {
      video.pause();
      showPoster();
    } else {
      if (!video.getAttribute("src")) video.src = file + ".mp4";
      video.play().catch(showPoster);
    }
    clearTimeout(midnightTimer);
    if (!archived && !document.hidden) midnightTimer = setTimeout(sync, day - (now % day));
  }

  video.addEventListener("playing", () => scene.classList.add("radar-video-playing"));
  for (const event of ["error", "waiting", "pause", "emptied"]) video.addEventListener(event, showPoster);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  reduced.addEventListener("change", sync);
  navigator.connection?.addEventListener("change", sync);
  sync();
})();
