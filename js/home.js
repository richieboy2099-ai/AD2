(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  const header = document.querySelector(".site-header");
  const hero = document.querySelector(".hero");
  const onScroll = () => {
    if (!header || !hero) return;
    const past = hero.getBoundingClientRect().bottom <= header.offsetHeight + 8;
    header.classList.toggle("is-solid", past);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const panel = document.getElementById("nav-panel");
  const toggle = document.querySelector(".nav-toggle");
  const closeMenu = () => {
    if (!panel || !toggle) return;
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
    document.body.style.overflow = "";
  };
  const openMenu = () => {
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Cerrar menú");
    document.body.style.overflow = "hidden";
    const closeBtn = panel.querySelector("[data-close-menu]");
    if (closeBtn) closeBtn.focus();
  };
  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      if (panel.hidden) openMenu();
      else closeMenu();
    });
    panel.querySelectorAll("a, [data-close-menu]").forEach((el) => {
      el.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  document.querySelectorAll(".nav-item").forEach((item) => {
    const button = item.querySelector(".nav-link");
    if (!button) return;
    button.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest(".nav-item")) return;
    document.querySelectorAll(".nav-item.is-open").forEach((item) => {
      item.classList.remove("is-open");
      const button = item.querySelector(".nav-link");
      if (button) button.setAttribute("aria-expanded", "false");
    });
  });

  const videos = [
    document.querySelector(".hero__video"),
    document.querySelector(".float-card video"),
    document.querySelector(".site-end__video"),
  ].filter(Boolean);
  if (videos.length) {
    const connection = navigator.connection;
    const slow = connection && (connection.saveData || /2g|3g/.test(connection.effectiveType || ""));
    videos.forEach((video) => {
      if (slow || reduce) {
        video.removeAttribute("autoplay");
        video.pause();
        video.hidden = true;
        return;
      }
      if (!("IntersectionObserver" in window)) return;
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      }, { threshold: 0.15 });
      videoObserver.observe(video);
    });
  }

  const indViewport = document.querySelector("[data-ind-viewport]");
  const indPrev = document.querySelector("[data-ind-prev]");
  const indNext = document.querySelector("[data-ind-next]");
  if (indViewport && indPrev && indNext) {
    const track = indViewport.querySelector(".ind-track");
    const originals = Array.from(track.querySelectorAll(".ind-card"));
    const count = originals.length;
    let looping = false;

    const placeClones = () => {
      track.querySelectorAll(".ind-card[data-ind-clone]").forEach((node) => node.remove());
      looping = count > 1 && track.scrollWidth - indViewport.clientWidth > 4;
      if (!looping) return;
      const makeSet = () => {
        const frag = document.createDocumentFragment();
        originals.forEach((card) => {
          const clone = card.cloneNode(true);
          clone.dataset.indClone = "";
          clone.setAttribute("aria-hidden", "true");
          clone.tabIndex = -1;
          frag.appendChild(clone);
        });
        return frag;
      };
      track.appendChild(makeSet());
    };
    // The copy sits only after the real cards, so the first paint stays on
    // Retail aligned with the title. Passing the copy jumps back one set.
    const setWidth = () => {
      const clone = track.querySelector(".ind-card[data-ind-clone]");
      return clone ? clone.offsetLeft - originals[0].offsetLeft : 0;
    };
    const step = () => (count > 1 ? originals[1].offsetLeft - originals[0].offsetLeft : 0);
    const recenter = () => {
      if (!looping) return;
      const width = setWidth();
      if (width <= 0) return;
      if (indViewport.scrollLeft >= width) indViewport.scrollLeft -= width;
    };
    placeClones();

    const sync = () => {
      if (looping) {
        indPrev.disabled = false;
        indNext.disabled = false;
        return;
      }
      const maxScroll = indViewport.scrollWidth - indViewport.clientWidth;
      indPrev.disabled = indViewport.scrollLeft <= 4;
      indNext.disabled = indViewport.scrollLeft >= maxScroll - 4;
    };
    let animation = 0;
    let animating = false;
    const animateTo = (target) => {
      cancelAnimationFrame(animation);
      const from = indViewport.scrollLeft;
      const finish = () => {
        indViewport.scrollLeft = target;
        recenter();
        indViewport.style.scrollSnapType = "";
        animating = false;
        sync();
      };
      if (reduce || Math.abs(target - from) < 1) {
        animating = true;
        finish();
        return;
      }
      const t0 = performance.now();
      animating = true;
      indViewport.style.scrollSnapType = "none";
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / 500);
        const eased = 1 - Math.pow(1 - k, 3);
        indViewport.scrollLeft = from + (target - from) * eased;
        if (k < 1) animation = requestAnimationFrame(tick);
        else finish();
      };
      animation = requestAnimationFrame(tick);
    };
    const go = (direction) => {
      if (looping) {
        if (direction < 0 && indViewport.scrollLeft <= 4) indViewport.scrollLeft += setWidth();
        animateTo(indViewport.scrollLeft + direction * step());
        return;
      }
      const maxScroll = indViewport.scrollWidth - indViewport.clientWidth;
      const first = originals[0].offsetLeft;
      const offsets = originals.map((cardEl) => Math.min(cardEl.offsetLeft - first, maxScroll));
      const current = indViewport.scrollLeft;
      const target = direction > 0
        ? offsets.find((x) => x > current + 4)
        : offsets.slice().reverse().find((x) => x < current - 4);
      animateTo(target === undefined ? (direction > 0 ? maxScroll : 0) : target);
    };
    indPrev.addEventListener("click", () => go(-1));
    indNext.addEventListener("click", () => go(1));
    indViewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
    });
    indViewport.addEventListener("scroll", () => {
      if (!animating) recenter();
      sync();
    }, { passive: true });
    window.addEventListener("resize", () => {
      placeClones();
      indViewport.scrollLeft = 0;
      sync();
    });
    sync();
  }

  const bindStack = (cards, dots, prev, next, onChange) => {
    if (!cards.length) return;
    let index = 0;
    const show = (nextIndex) => {
      index = (nextIndex + cards.length) % cards.length;
      cards.forEach((cardEl, i) => {
        const on = i === index;
        cardEl.classList.toggle("is-active", on);
        cardEl.hidden = !on;
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-selected", i === index ? "true" : "false"));
      if (onChange) onChange(index, cards.length);
    };
    if (prev) prev.addEventListener("click", () => show(index - 1));
    if (next) next.addEventListener("click", () => show(index + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
  };

  const clientTrack = document.querySelector("[data-client-track]");
  const clientCards = Array.from(document.querySelectorAll("[data-client-card]"));
  const clientPrev = document.querySelector("[data-client-prev]");
  const clientNext = document.querySelector("[data-client-next]");
  if (clientTrack && clientCards.length) {
    let clientIndex = 0;
    const showClient = (nextIndex) => {
      clientIndex = (nextIndex + clientCards.length) % clientCards.length;
      const card = clientCards[0];
      const gap = parseFloat(getComputedStyle(clientTrack).columnGap || getComputedStyle(clientTrack).gap) || 0;
      const step = card.offsetWidth + gap;
      clientTrack.style.transform = "translateX(" + (-clientIndex * step) + "px)";
      clientCards.forEach((item, i) => item.classList.toggle("is-active", i === clientIndex));
    };
    if (clientPrev) clientPrev.addEventListener("click", () => showClient(clientIndex - 1));
    if (clientNext) clientNext.addEventListener("click", () => showClient(clientIndex + 1));
    window.addEventListener("resize", () => showClient(clientIndex));
    showClient(0);
  }

  const bandBackgrounds = Array.from(document.querySelectorAll(".band__bgs img"));
  bindStack(
    Array.from(document.querySelectorAll("[data-case]")),
    Array.from(document.querySelectorAll("[data-case-dot]")),
    document.querySelector("[data-case-prev]"),
    document.querySelector("[data-case-next]"),
    (index) => {
      bandBackgrounds.forEach((image, i) => image.classList.toggle("is-active", i === index));
    }
  );

  const tabButtons = Array.from(document.querySelectorAll("[data-tab]"));
  const tabPanels = Array.from(document.querySelectorAll("[data-tab-panel]"));
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.tab;
      tabButtons.forEach((item) => item.setAttribute("aria-selected", item === button ? "true" : "false"));
      tabPanels.forEach((panelEl) => {
        const on = panelEl.dataset.tabPanel === id;
        panelEl.classList.toggle("is-active", on);
        panelEl.hidden = !on;
      });
    });
  });

  const playCounts = (root) => {
    root.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.getAttribute("data-count"));
      if (!Number.isFinite(target)) return;
      const started = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - started) / 1200);
        const eased = 1 - (1 - progress) * (1 - progress);
        el.textContent = String(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      };
      el.textContent = "0";
      requestAnimationFrame(step);
    });
  };
  const watchCounts = (root, onShow) => {
    if (!root) return;
    const reveal = () => { if (onShow) onShow(); };
    if (reduce || !("IntersectionObserver" in window)) {
      reveal();
      return;
    }
    root.querySelectorAll("[data-count]").forEach((el) => { el.textContent = "0"; });
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      reveal();
      playCounts(root);
      observer.disconnect();
    }, { rootMargin: "0px 0px -20% 0px", threshold: 0 });
    observer.observe(root);
  };
  watchCounts(document.querySelector(".intro__stats"), () => {
    document.querySelector(".intro__stats").classList.add("is-in");
  });
  watchCounts(document.querySelector(".band"));

  document.querySelectorAll("[data-reveal-stagger]").forEach((group) => {
    const step = Number(group.getAttribute("data-reveal-stagger")) || 80;
    Array.from(group.children).forEach((child, idx) => {
      if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "");
      child.style.setProperty("--reveal-delay", Math.min(idx * step, 480) + "ms");
    });
  });

  if ("IntersectionObserver" in window) {
    const revealNodes = document.querySelectorAll("[data-reveal]");
    if (reduce) {
      revealNodes.forEach((node) => node.classList.add("is-in"));
    } else {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealNodes.forEach((node) => revealObserver.observe(node));
    }
  } else {
    document.querySelectorAll("[data-reveal]").forEach((node) => node.classList.add("is-in"));
  }

  const clientLogosHost = document.querySelector("[data-client-logos]");
  if (clientLogosHost) {
    const customerLogos = [
      { file: "1026px-American_Express_logo_(2018).svg 1.png", alt: "American Express" },
      { file: "2560px-Nestlé_Purina_PetCare_logo.svg 1.png", alt: "Nestlé Purina" },
      { file: "Bimbo_logo 1.png", alt: "Bimbo" },
      { file: "Citibanamex_logo.svg 1.png", alt: "Citibanamex" },
      { file: "Coca-Cola_logo.svg 1.png", alt: "Coca-Cola" },
      { file: "Colgate_logo_red.svg 1.png", alt: "Colgate" },
      { file: "MicrosoftTeams-image (8) 1.png", alt: "Cliente Artificial Dynamics" },
      { file: "Pepsi_logo_2014.svg 1.png", alt: "Pepsi" },
      { file: "Pfizer_logo.svg.png", alt: "Pfizer" },
      { file: "Playstation_logo_colour.svg 1.png", alt: "PlayStation" },
      { file: "Samsung_Orig_Wordmark_BLUE_RGB 1.png", alt: "Samsung" },
      { file: "Sigma_Alimentos_logotipo 1.png", alt: "Sigma Alimentos" },
      { file: "Smart_Fit_logo 2.png", alt: "Smart Fit" },
      { file: "logo-gpo-bimbo-barcel.png", alt: "Barcel" },
      { file: "logo-scjohnson 2.png", alt: "SC Johnson" },
      { file: "nestle-13 2.png", alt: "Nestlé" },
    ];
    for (let i = customerLogos.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [customerLogos[i], customerLogos[j]] = [customerLogos[j], customerLogos[i]];
    }
    const frag = document.createDocumentFragment();
    customerLogos.slice(0, 9).forEach((item, idx) => {
      const li = document.createElement("li");
      li.setAttribute("data-reveal", "");
      li.style.setProperty("--reveal-delay", Math.min(idx * 60, 480) + "ms");
      const img = document.createElement("img");
      img.src = encodeURI("img/customers/" + item.file);
      img.alt = item.alt;
      img.loading = "lazy";
      const setShape = () => {
        const r = img.naturalWidth / (img.naturalHeight || 1);
        img.dataset.shape = r < 1.4 ? "square" : r > 3.6 ? "wide" : "mid";
      };
      if (img.complete && img.naturalWidth) setShape(); else img.addEventListener("load", setShape, { once: true });
      li.appendChild(img);
      frag.appendChild(li);
    });
    clientLogosHost.replaceChildren(frag);
    if ("IntersectionObserver" in window && !reduce) {
      const logoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          logoObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      clientLogosHost.querySelectorAll("[data-reveal]").forEach((node) => logoObserver.observe(node));
    } else {
      clientLogosHost.querySelectorAll("[data-reveal]").forEach((node) => node.classList.add("is-in"));
    }
  }

  document.querySelectorAll("[data-mesh]").forEach((host, index) => mountMesh(host, reduce, index));

  /* Back to top */
  const backToTop = document.querySelector("[data-back-to-top]");
  if (backToTop) {
    const syncTopBtn = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 400);
    };
    window.addEventListener("scroll", syncTopBtn, { passive: true });
    syncTopBtn();
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* Contact modal */
  const contactModal = document.querySelector("[data-contact-modal]");
  const contactForm = document.querySelector("[data-contact-form]");
  const contactSuccess = document.querySelector("[data-contact-success]");
  const openContactModal = () => {
    if (!contactModal) return;
    if (contactForm) {
      contactForm.hidden = false;
      contactForm.reset();
    }
    if (contactSuccess) contactSuccess.hidden = true;
    contactModal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = contactModal.querySelector("input");
    if (firstInput) firstInput.focus();
  };
  const closeContactModal = () => {
    if (!contactModal || contactModal.hidden) return;
    contactModal.hidden = true;
    document.body.style.overflow = "";
  };
  document.querySelectorAll("[data-open-contact]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openContactModal();
    });
  });
  document.querySelectorAll("[data-contact-close]").forEach((btn) => {
    btn.addEventListener("click", closeContactModal);
  });
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactForm.hidden = true;
      if (contactSuccess) contactSuccess.hidden = false;
    });
  }

  /* Floating Chatbot */
  const chatbot = document.querySelector("[data-chatbot]");
  if (chatbot) {
    const panel = chatbot.querySelector("#chatbot-panel");
    const toggleBtn = chatbot.querySelector("[data-chatbot-toggle]");
    const closeBtn = chatbot.querySelector("[data-chatbot-close]");
    const messages = chatbot.querySelector("[data-chatbot-messages]");
    const form = chatbot.querySelector("[data-chatbot-form]");
    const input = form ? form.querySelector("input") : null;

    const setChatOpen = (open) => {
      if (!panel || !toggleBtn) return;
      panel.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (open && input) input.focus();
    };
    if (toggleBtn) toggleBtn.addEventListener("click", () => setChatOpen(panel.hidden));
    if (closeBtn) closeBtn.addEventListener("click", () => setChatOpen(false));

    const addMsg = (text, who) => {
      if (!messages) return;
      const div = document.createElement("div");
      div.className = "chatbot__msg chatbot__msg--" + who;
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    };

    const replyFor = (query) => {
      const q = query.toLowerCase();
      if (q.includes("demo") || q.includes("asesor") || q.includes("contact")) {
        addMsg("Con gusto. Te abro el formulario para agendar una demo con un especialista.", "bot");
        window.setTimeout(() => {
          setChatOpen(false);
          openContactModal();
        }, 650);
        return;
      }
      if (q.includes("gosharp")) {
        addMsg("GoSharp unifica tu operación de ventas en una sola vista con decisiones guiadas por IA para incrementar conversión y sell-out.", "bot");
        return;
      }
      if (q.includes("kvanto")) {
        addMsg("Kvanto monitorea tu fuerza de campo y el punto de venta en tiempo real para asegurar la ejecución en tienda.", "bot");
        return;
      }
      if (q.includes("radyus")) {
        addMsg("Radyus optimiza rutas, andenes y entregas de última milla con visibilidad en vivo de toda tu operación logística.", "bot");
        return;
      }
      if (q.includes("viz")) {
        addMsg("VIZ analiza el comportamiento del shopper en tienda en tiempo real mediante visión por computadora.", "bot");
        return;
      }
      if (q.includes("ctrl")) {
        addMsg("CTRL+ agiliza el reclutamiento, verificación y gestión de personal de promotoría en campo.", "bot");
        return;
      }
      addMsg("Gracias por tu mensaje. Puedo contarte sobre GoSharp, Kvanto, Radyus, VIZ o CTRL+, o abrir el formulario para agendar una demo.", "bot");
    };

    chatbot.querySelectorAll("[data-chat-chip]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const text = chip.getAttribute("data-chat-chip") || chip.textContent.trim();
        addMsg(text, "user");
        window.setTimeout(() => replyFor(text), 260);
      });
    });

    if (form && input) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        addMsg(text, "user");
        input.value = "";
        window.setTimeout(() => replyFor(text), 300);
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeContactModal();
        setChatOpen(false);
      }
    });
  }
})();

function mountMesh(host, reduce, index) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.setAttribute("aria-hidden", "true");
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  const gradientId = "mesh-gradient-" + index;
  const gradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
  gradient.id = gradientId;
  gradient.setAttribute("gradientUnits", "userSpaceOnUse");
  [["0", "#8FC3C4"], ["0.3", "#9AA6D8"], ["0.65", "#6474BC"], ["1", "#8FC3C4"]].forEach(([offset, color]) => {
    const stop = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop.setAttribute("offset", offset);
    stop.setAttribute("stop-color", color);
    gradient.appendChild(stop);
  });
  defs.appendChild(gradient);
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "url(#" + gradientId + ")");
  path.setAttribute("stroke-width", "0.9");
  path.setAttribute("stroke-linejoin", "round");
  svg.appendChild(defs);
  svg.appendChild(path);
  svg.style.opacity = "0.4";
  host.appendChild(svg);

  const meshPath = (w, h, ph) => {
    const nu = w < 700 ? 22 : 34;
    const nv = w < 700 ? 16 : 22;
    const seed = 2;
    const yaw = 0.45;
    const sc = 1.5;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const point = (i, j) => {
      let u = i / nu;
      let v = j / nv;
      u += 0.055 * Math.sin(6.283 * (u * 1.4) + seed);
      v += 0.07 * Math.sin(6.283 * (v * 1.1) + seed * 1.7);
      const x = u - 0.5;
      const y = v - 0.5;
      const z = 0.2 * Math.sin(5.2 * x + 3.1 * y + ph + seed)
        + 0.14 * Math.sin(8 * y - 4.4 * x - ph * 0.7)
        + 0.08 * Math.cos(22 * x * y + ph * 0.5);
      const X = x * c - y * s;
      const Y = x * s + y * c;
      const f = 1 / (1 + 0.55 * Y);
      return (w / 2 + X * w * sc * f).toFixed(1) + " " + (h * 0.55 + Y * h * 0.9 * f - z * h * 1.2 * f).toFixed(1);
    };
    let d = "";
    for (let i = 0; i <= nu; i += 1) {
      d += "M";
      for (let j = 0; j <= nv; j += 1) d += (j ? "L" : "") + point(i, j);
    }
    for (let j = 0; j <= nv; j += 1) {
      d += "M";
      for (let i = 0; i <= nu; i += 1) d += (i ? "L" : "") + point(i, j);
    }
    return d;
  };

  let frame = 0;
  let visible = true;
  const draw = (ph) => {
    const rect = host.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(280, Math.round(rect.height));
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    gradient.setAttribute("x2", String(w));
    path.setAttribute("d", meshPath(w, h, ph));
  };
  draw(0);
  if (reduce) return;

  const started = performance.now();
  const loop = (now) => {
    if (visible && now - frame > 66) {
      frame = now;
      draw(((now - started) / 25000) * 6.283);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  if ("IntersectionObserver" in window) {
    const meshObserver = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
    }, { threshold: 0.05 });
    meshObserver.observe(host);
  }
}
