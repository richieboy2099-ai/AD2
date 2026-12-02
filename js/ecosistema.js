(function () {
  const section = document.getElementById("soluciones");
  if (!section || !section.classList.contains("eco")) return;

  const N = 5;
  const EXPAND_END = 0.22;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktopMq = window.matchMedia("(min-width: 1001px)");

  const stage = section.querySelector("[data-eco-stage]");
  const rail = section.querySelector("[data-eco-rail]");
  const fill = section.querySelector("[data-eco-fill]");
  const slides = Array.from(section.querySelectorAll("[data-eco-slide]"));
  const medias = Array.from(section.querySelectorAll("[data-eco-media]"));
  const ticks = Array.from(section.querySelectorAll("[data-eco-tick]"));
  const pips = Array.from(section.querySelectorAll("[data-eco-pip]"));

  const mobileMedias = Array.from(section.querySelectorAll(".eco__m-media[data-video]"));

  let cur = -1;
  let ticking = false;
  let sectionNear = false;

  const isDesktop = () => desktopMq.matches && !reduce;

  const pauseAll = (list) => {
    list.forEach((media) => {
      const video = media.querySelector("video");
      if (video) video.pause();
    });
  };

  const playClip = (video) => {
    const pending = video.play();
    if (pending) pending.catch(() => {});
  };

  const playActiveVideo = (index) => {
    if (!sectionNear || !isDesktop()) {
      pauseAll(medias);
      return;
    }
    medias.forEach((media, k) => {
      const video = media.querySelector("video");
      if (!video) return;
      if (k === index) {
        if (video.paused) playClip(video);
      } else if (!video.paused) {
        video.pause();
      }
    });
  };

  const syncMobileVideos = () => {
    if (!sectionNear || isDesktop()) {
      pauseAll(mobileMedias);
      return;
    }
    const viewportMid = window.innerHeight / 2;
    let active = null;
    let best = Infinity;
    mobileMedias.forEach((media) => {
      const box = media.getBoundingClientRect();
      const visible = box.bottom > 0 && box.top < window.innerHeight;
      if (!visible) return;
      const mid = (box.top + box.bottom) / 2;
      const distance = Math.abs(mid - viewportMid);
      if (distance < best) {
        best = distance;
        active = media;
      }
    });
    mobileMedias.forEach((media) => {
      const video = media.querySelector("video");
      if (!video) return;
      if (media === active) {
        if (video.paused) playClip(video);
      } else if (!video.paused) {
        video.pause();
      }
    });
  };

  const activate = (i) => {
    if (i === cur || i < 0 || i >= N) return;
    const prev = cur;
    cur = i;

    slides.forEach((slide, k) => {
      slide.classList.remove("is-on", "is-out");
      if (k === i) {
        slide.classList.add("is-on");
        slide.removeAttribute("aria-hidden");
      } else if (k === prev) {
        slide.classList.add("is-out");
        slide.setAttribute("aria-hidden", "true");
      } else {
        slide.setAttribute("aria-hidden", "true");
      }
    });

    if (prev >= 0) {
      window.setTimeout(() => {
        if (slides[prev] && cur !== prev) slides[prev].classList.remove("is-out");
      }, 450);
    }

    ticks.forEach((tick, k) => {
      tick.classList.toggle("is-on", k === i);
      tick.classList.toggle("is-done", k < i);
      if (k === i) tick.setAttribute("aria-current", "true");
      else tick.removeAttribute("aria-current");
    });

    pips.forEach((pip, k) => pip.classList.toggle("is-on", k === i));

    medias.forEach((media, k) => {
      media.classList.remove("is-on", "is-out");
      if (k === i) media.classList.add("is-on");
      else if (k === prev) media.classList.add("is-out");
    });

    playActiveVideo(i);
  };

  const applyExpand = (expand) => {
    if (!stage) return;
    stage.style.setProperty("--eco-expand", String(expand));
    stage.classList.toggle("is-expanded", expand >= 0.98);
  };

  const sectionIsNear = () => {
    const box = section.getBoundingClientRect();
    const margin = window.innerHeight;
    return box.bottom > -margin && box.top < window.innerHeight + margin;
  };

  const syncNear = () => {
    sectionNear = sectionIsNear();
    if (sectionNear) hydrateVideos();
    else {
      pauseAll(medias);
      pauseAll(mobileMedias);
    }
  };

  /* progreso: 0→EXPAND_END crece el media; luego cambian las 5 plataformas */
  const update = () => {
    ticking = false;
    syncNear();
    if (!isDesktop()) {
      applyExpand(1);
      pauseAll(medias);
      syncMobileVideos();
      return;
    }
    pauseAll(mobileMedias);

    const total = section.offsetHeight - window.innerHeight;
    if (total <= 0) {
      applyExpand(1);
      activate(0);
      return;
    }

    const top = section.getBoundingClientRect().top;
    const progress = Math.min(1, Math.max(0, -top / total));
    const expand = Math.min(1, progress / EXPAND_END);
    applyExpand(expand);

    const platformProgress = progress <= EXPAND_END
      ? 0
      : (progress - EXPAND_END) / (1 - EXPAND_END);
    const f = platformProgress * N;
    const i = Math.min(N - 1, Math.floor(f));
    activate(i);

    if (!rail || !fill) return;
    const H = rail.offsetHeight;
    fill.style.setProperty("--full", H + "px");
    const seg = H / (N - 1);
    const base = i * seg;
    const frac = Math.min(1, (f - i) * 1.1);
    fill.style.height = (i < N - 1 ? base + seg * frac : H) + "px";
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  const goTo = (i) => {
    if (!isDesktop()) {
      activate(i);
      return;
    }
    const total = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const platformSpan = 1 - EXPAND_END;
    const targetProgress = EXPAND_END + platformSpan * ((i + 0.5) / N);
    const target = top + total * targetProgress;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  ticks.forEach((tick) => {
    tick.addEventListener("click", () => {
      const i = Number(tick.dataset.index);
      if (Number.isFinite(i)) goTo(i);
    });
  });

  section.querySelectorAll(".eco__cta").forEach((cta) => {
    cta.addEventListener("click", (event) => event.preventDefault());
  });

  medias.forEach((media) => {
    const img = media.querySelector("img");
    if (!img) return;
    const fail = () => media.classList.add("is-noimg");
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });

  const mountVideo = (media) => {
    const src = (media.dataset.video || "").trim();
    if (!src || media.querySelector("video")) return;
    const poster = media.querySelector("img");
    const video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("muted", "");
    video.setAttribute("loop", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-hidden", "true");
    if (poster) video.poster = poster.getAttribute("src") || poster.currentSrc || poster.src;
    video.src = src;
    media.insertBefore(video, media.firstChild);
    if (poster) poster.hidden = true;
  };

  const hydrateVideos = () => {
    if (reduce || !sectionNear) return;
    const list = isDesktop() ? medias : mobileMedias;
    list.forEach(mountVideo);
    if (isDesktop()) playActiveVideo(cur < 0 ? 0 : cur);
    else syncMobileVideos();
  };

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionNear = entry.isIntersecting;
          if (sectionNear) hydrateVideos();
          else {
            pauseAll(medias);
            pauseAll(mobileMedias);
          }
        });
      },
      { rootMargin: "100% 0px 100% 0px", threshold: 0 }
    );
    videoObserver.observe(section);
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  if (desktopMq.addEventListener) desktopMq.addEventListener("change", requestUpdate);
  else desktopMq.addListener(requestUpdate);

  activate(0);
  update();
})();
