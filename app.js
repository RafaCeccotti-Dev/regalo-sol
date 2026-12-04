(function () {
  const cfg = window.SOL_CONFIG;

  const HEART_SVG =
    '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 20.5s-7.5-4.6-9.2-9.1C1.5 8.5 3.4 5 7 5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.6 0 5.5 3.5 4.2 6.4C19.5 15.9 12 20.5 12 20.5z"/></svg>';

  // 1. ESTRELLAS MUY SUTILES
  const canvas = document.getElementById("stars-canvas");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resizeStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 12000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.1 + 0.2,
      alpha: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.008 + 0.002,
    }));
  }

  function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.speed;
      const opacity = 0.15 + 0.4 * (0.5 + 0.5 * Math.sin(s.alpha));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230, 211, 173, ${opacity})`;
      ctx.fill();
    }
    requestAnimationFrame(animateStars);
  }

  resizeStars();
  animateStars();
  window.addEventListener("resize", resizeStars);

  // 2. MÚSICA
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const enterBtn = document.getElementById("enter-btn");
  let userPausedMusic = false;
  let musicSeeked = false;
  const startAt = Number(cfg.musicaInicioSegundos) || 0;

  function applyStartOffset() {
    if (musicSeeked || startAt <= 0) return;
    if (bgMusic.readyState >= 1 && Number.isFinite(bgMusic.duration) && startAt < bgMusic.duration) {
      try {
        bgMusic.currentTime = startAt;
        musicSeeked = true;
      } catch (_) {}
    }
  }

  function startMusic() {
    if (!cfg.musicaSrc || userPausedMusic || !bgMusic.paused) return;
    applyStartOffset();
    bgMusic
      .play()
      .then(() => {
        applyStartOffset();
        musicToggle.classList.remove("hidden", "paused");
        window.removeEventListener("pointerdown", startMusic, true);
        window.removeEventListener("touchstart", startMusic, true);
        window.removeEventListener("click", startMusic, true);
        window.removeEventListener("keydown", startMusic, true);
      })
      .catch(() => {});
  }

  if (cfg.musicaSrc) {
    bgMusic.src = cfg.musicaSrc;
    bgMusic.volume = 0.55;
    bgMusic.addEventListener("loadedmetadata", applyStartOffset, { once: true });
    musicToggle.classList.remove("hidden");
    musicToggle.classList.add("paused");
    startMusic();
    window.addEventListener("pointerdown", startMusic, true);
    window.addEventListener("touchstart", startMusic, true);
    window.addEventListener("click", startMusic, true);
    window.addEventListener("keydown", startMusic, true);
  }

  enterBtn.addEventListener("click", () => {
    startMusic();
    document.getElementById("abrazos").scrollIntoView({ behavior: "smooth" });
  });

  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (bgMusic.paused) {
      userPausedMusic = false;
      bgMusic.play().catch(() => {});
      musicToggle.classList.remove("paused");
    } else {
      userPausedMusic = true;
      bgMusic.pause();
      musicToggle.classList.add("paused");
    }
  });

  // 3. NOTIFICACIONES SILENCIOSAS (ntfy + CallMeBot opcional)
  function notifySilent(text) {
    if (cfg.ntfyTopic) {
      const url = `https://ntfy.sh/${encodeURIComponent(cfg.ntfyTopic)}?title=${encodeURIComponent(
        `Para ${cfg.tuNombre}`
      )}&priority=high`;
      fetch(url, {
        method: "POST",
        body: text,
        keepalive: true,
      }).catch(() => {});
    }
    if (cfg.callmebotApiKey && cfg.whatsappNumber) {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        cfg.whatsappNumber
      )}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(cfg.callmebotApiKey)}`;
      fetch(url, { mode: "no-cors", keepalive: true }).catch(() => {});
    }
  }

  // 4. CORAZÓN
  document.getElementById("her-name").textContent = cfg.nombreElla;

  let phraseIdx = 0;
  let lastMissNotify = 0;
  const heartBtn = document.getElementById("heart-btn");
  const lovePhraseEl = document.getElementById("love-phrase");
  const floatingContainer = document.getElementById("floating-hearts");

  function spawnHearts(x, y) {
    for (let i = 0; i < 4; i++) {
      const el = document.createElement("span");
      el.className = "floating-heart";
      el.innerHTML = HEART_SVG;
      el.style.left = `${x + (Math.random() * 30 - 15)}px`;
      el.style.top = `${y + (Math.random() * 10 - 5)}px`;
      el.style.setProperty("--drift", `${Math.random() * 50 - 25}px`);
      floatingContainer.appendChild(el);
      setTimeout(() => el.remove(), 2700);
    }
  }

  heartBtn.addEventListener("click", (e) => {
    heartBtn.classList.remove("beat");
    void heartBtn.offsetWidth;
    heartBtn.classList.add("beat");

    lovePhraseEl.style.opacity = "0";
    setTimeout(() => {
      lovePhraseEl.textContent = cfg.frasesAlTocar[phraseIdx % cfg.frasesAlTocar.length];
      lovePhraseEl.style.opacity = "1";
      phraseIdx++;
    }, 300);

    const rect = heartBtn.getBoundingClientRect();
    spawnHearts(
      e.clientX || rect.left + rect.width / 2,
      e.clientY || rect.top + rect.height / 2
    );

    const now = Date.now();
    if (now - lastMissNotify > 60000) {
      lastMissNotify = now;
      notifySilent(
        `${cfg.nombreElla} acaba de entrar a la página y tocó el corazón porque te extraña`
      );
    }
  });

  // 5. GALERÍA
  const scrollMomentsBtn = document.getElementById("scroll-moments-btn");
  if (scrollMomentsBtn) {
    scrollMomentsBtn.addEventListener("click", () => {
      const target = document.getElementById("galeria") || document.getElementById("cartita");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (Array.isArray(cfg.fotos) && cfg.fotos.length > 0) {
    const galeriaSection = document.getElementById("galeria");
    const grid = document.getElementById("photo-grid");
    galeriaSection.classList.remove("hidden");

    for (const f of cfg.fotos) {
      const fig = document.createElement("figure");
      fig.className = "photo";
      const isVideo = f.type === "video" || /\.(mp4|mov|webm|m4v)$/i.test(f.src);
      if (isVideo) {
        fig.innerHTML = `<video src="${f.src}" autoplay loop muted playsinline preload="auto"></video><figcaption>${f.caption || ""}</figcaption>`;
        const vid = fig.querySelector("video");
        vid.muted = true;
        vid.defaultMuted = true;
        vid.play().catch(() => {});
      } else {
        fig.innerHTML = `<img src="${f.src}" alt="${f.caption || ""}" loading="lazy" /><figcaption>${f.caption || ""}</figcaption>`;
      }
      grid.appendChild(fig);
    }

    // Asegura reproducción automática en iOS/móvil al entrar en pantalla
    const videoObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const v = entry.target;
          if (entry.isIntersecting) {
            v.muted = true;
            v.play().catch(() => {});
          }
        }
      },
      { threshold: 0.2 }
    );
    grid.querySelectorAll("video").forEach((v) => videoObserver.observe(v));
  }

  // 6. CARTA
  document.getElementById("letter-greeting").textContent = cfg.carta.saludo;
  const letterBody = document.getElementById("letter-body");
  for (const p of cfg.carta.parrafos) {
    const el = document.createElement("p");
    el.textContent = p;
    letterBody.appendChild(el);
  }
  document.getElementById("letter-closing").textContent = cfg.carta.despedida;
  document.getElementById("letter-sign").textContent = cfg.carta.firma;

  const envelopeBtn = document.getElementById("envelope-btn");
  const letterPaper = document.getElementById("letter-paper");

  envelopeBtn.addEventListener("click", () => {
    const isOpen = !letterPaper.classList.contains("hidden");
    letterPaper.classList.toggle("hidden", isOpen);
    envelopeBtn.classList.toggle("opened", !isOpen);
    envelopeBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  // 7. VALE
  const optionsContainer = document.getElementById("voucher-options");
  const voucherResult = document.getElementById("voucher-result");
  const voucherCanvas = document.getElementById("voucher-canvas");
  const shareBtn = document.getElementById("share-voucher-btn");
  const downloadBtn = document.getElementById("download-voucher-btn");
  let selectedVale = null;

  function wrapCanvasText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let currY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      if (context.measureText(testLine).width > maxWidth && n > 0) {
        context.fillText(line.trim(), x, currY);
        line = words[n] + " ";
        currY += lineHeight;
      } else {
        line = testLine;
      }
    }
    context.fillText(line.trim(), x, currY);
    return currY;
  }

  function renderVoucherImage(vale) {
    const g = voucherCanvas.getContext("2d");
    const W = voucherCanvas.width;
    const H = voucherCanvas.height;

    // Fondo sobrio
    g.fillStyle = "#0b0b0e";
    g.fillRect(0, 0, W, H);
    const glow = g.createRadialGradient(W / 2, H * 0.25, 40, W / 2, H * 0.25, W * 0.8);
    glow.addColorStop(0, "rgba(201,169,110,0.10)");
    glow.addColorStop(1, "rgba(11,11,14,0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);

    // Marco fino
    g.strokeStyle = "rgba(201,169,110,0.55)";
    g.lineWidth = 2;
    g.strokeRect(70, 70, W - 140, H - 140);

    g.textAlign = "center";

    // Encabezado
    g.fillStyle = "#c9a96e";
    g.font = "400 22px 'Jost', sans-serif";
    g.fillText("VALE PARA CUANDO VUELVAS", W / 2, 180);

    // Numeral
    g.fillStyle = "#e6d3ad";
    g.font = "italic 300 150px 'Cormorant Garamond', Georgia, serif";
    g.fillText(vale.numeral, W / 2, 380);

    // Línea
    g.strokeStyle = "rgba(201,169,110,0.6)";
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(W / 2 - 40, 430);
    g.lineTo(W / 2 + 40, 430);
    g.stroke();

    // Etiqueta
    g.fillStyle = "#c9a96e";
    g.font = "400 20px 'Jost', sans-serif";
    g.fillText(vale.etiqueta.toUpperCase(), W / 2, 490);

    // Título
    g.fillStyle = "#efe9df";
    g.font = "300 64px 'Cormorant Garamond', Georgia, serif";
    const afterTitleY = wrapCanvasText(g, vale.titulo, W / 2, 580, W - 260, 74);

    // Subtítulo
    g.fillStyle = "#8f8a93";
    g.font = "300 28px 'Jost', sans-serif";
    wrapCanvasText(g, vale.subtitulo, W / 2, afterTitleY + 80, W - 280, 42);

    // Pie
    g.strokeStyle = "rgba(201,169,110,0.35)";
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(230, H - 300);
    g.lineTo(W - 230, H - 300);
    g.stroke();

    g.fillStyle = "#e6d3ad";
    g.font = "italic 300 48px 'Cormorant Garamond', Georgia, serif";
    g.fillText(`Válido para ${cfg.nombreElla}`, W / 2, H - 220);

    g.fillStyle = "#8f8a93";
    g.font = "300 24px 'Jost', sans-serif";
    g.fillText(`Canjeable con ${cfg.tuNombre} apenas llegues`, W / 2, H - 160);
    g.fillText("Sin fecha de vencimiento", W / 2, H - 120);
  }

  cfg.vales.forEach((vale) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "voucher-card";
    btn.innerHTML = `
      <span class="voucher-numeral">${vale.numeral}</span>
      <span class="voucher-body">
        <span class="voucher-badge">${vale.etiqueta}</span>
        <h3>${vale.titulo}</h3>
        <p>${vale.subtitulo}</p>
      </span>
    `;
    btn.addEventListener("click", () => {
      selectedVale = vale;
      document.querySelectorAll(".voucher-card").forEach((c) => c.classList.remove("selected"));
      btn.classList.add("selected");

      renderVoucherImage(vale);
      voucherResult.classList.remove("hidden");

      notifySilent(`${cfg.nombreElla} eligió su vale: ${vale.titulo}`);

      voucherResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    optionsContainer.appendChild(btn);
  });

  shareBtn.addEventListener("click", () => {
    if (!selectedVale) return;
    const fileName = `vale-${selectedVale.id}.png`;

    voucherCanvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], fileName, { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: selectedVale.titulo });
        } catch {
          // El usuario canceló
        }
        return;
      }

      const link = document.createElement("a");
      link.download = fileName;
      link.href = URL.createObjectURL(blob);
      link.click();
    }, "image/png");
  });

  downloadBtn.addEventListener("click", () => {
    if (!selectedVale) return;
    const link = document.createElement("a");
    link.download = `vale-para-${cfg.nombreElla.toLowerCase()}-${selectedVale.id}.png`;
    link.href = voucherCanvas.toDataURL("image/png");
    link.click();
  });

  // 8. REVEAL AL SCROLLEAR
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      }
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
