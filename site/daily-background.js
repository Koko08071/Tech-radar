(() => {
  const video = document.getElementById("radar-background-video");
  if (!video || location.pathname.startsWith("/archive/")) return;
  const scene = video.parentElement;
  const credit = document.getElementById("daily-scenery-credit");
  const videoSrc = "/assets/2026-11-27-background-robotics.mp4";
  const posterSrc = "/assets/2026-11-27-background-robotics.jpg";
  const creditUrl = "https://www.pexels.com/photo/industrial-robot-arm-in-a-manufacturing-facility-34207359/";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 768px)");
  const motion = new URLSearchParams(location.search).get("motion");

  function showPoster() {
    scene.classList.remove("radar-video-playing");
  }

  function sync() {
    video.poster = posterSrc;
    document.documentElement.style.setProperty("--daily-scenery-photo", 'url("' + posterSrc + '")');
    if (credit) {
      credit.href = creditUrl;
      credit.textContent = "背景影像 · 工业机器人 · Freek Wolsink / Pexels";
    }

    const allowMotion = motion === "on" ||
      (motion !== "off" && !mobile.matches && !reduced.matches && !navigator.connection?.saveData);
    if (document.hidden || !allowMotion) {
      video.pause();
      showPoster();
      return;
    }

    if (video.getAttribute("src") !== videoSrc) {
      video.src = videoSrc;
      video.load();
    }
    video.play().catch(showPoster);
  }

  video.addEventListener("playing", () => scene.classList.add("radar-video-playing"));
  for (const event of ["error", "waiting", "pause", "emptied"]) video.addEventListener(event, showPoster);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  reduced.addEventListener("change", sync);
  mobile.addEventListener("change", sync);
  navigator.connection?.addEventListener("change", sync);
  sync();
})();
