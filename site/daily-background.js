(() => {
  const video = document.getElementById("radar-background-video");
  if (!video || location.pathname.startsWith("/archive/")) return;
  const scene = video.parentElement;
  const credit = document.getElementById("daily-scenery-credit");
  const videoSrc = "/assets/2026-12-07-background-robotics.mp4";
  const posterSrc = "/assets/2026-12-07-background-robotics.jpg";
  const creditUrl = "https://www.pexels.com/video/industrial-robotic-arm-operating-in-a-laboratory-32386519/";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 768px)");
  const motion = new URLSearchParams(location.search).get("motion");
  let generation = 0;
  const allowed = () => motion === "on" || (motion !== "off" && !mobile.matches && !reduced.matches && !navigator.connection?.saveData);
  function showPoster() { generation++; scene.classList.remove("radar-video-playing"); }
  function revealFrame() {
    if (!allowed() || document.hidden || video.paused || scene.classList.contains("radar-video-playing")) return;
    const request = ++generation;
    const reveal = () => { if (request === generation && allowed() && !document.hidden && !video.paused && video.readyState >= 2) scene.classList.add("radar-video-playing"); };
    if (typeof video.requestVideoFrameCallback === "function") video.requestVideoFrameCallback(reveal);
    else reveal();
  }
  function sync() {
    video.poster = posterSrc;
    document.documentElement.style.setProperty("--daily-scenery-photo", 'url("' + posterSrc + '")');
    if (credit) { credit.href = creditUrl; credit.textContent = "背景影像 · 实验室机器人机械臂 · Usman Abdulrasheed Gambo / Pexels"; }
    if (!allowed()) { video.pause(); showPoster(); return; }
    if (document.hidden) { video.pause(); return; }
    if (video.getAttribute("src") !== videoSrc) { showPoster(); video.src = videoSrc; video.load(); }
    video.play().then(revealFrame).catch(showPoster);
  }
  video.addEventListener("playing", revealFrame);
  // Keep the last decoded frame during ordinary buffering and tab switches.
  // Fall back only on a real media failure, source reset, or motion policy change.
  for (const event of ["error", "emptied"]) video.addEventListener(event, showPoster);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  reduced.addEventListener("change", sync);
  mobile.addEventListener("change", sync);
  navigator.connection?.addEventListener("change", sync);
  sync();
})();
