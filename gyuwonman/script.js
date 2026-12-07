/* =========================================================================
   규원 (Lee Gyuwon) — Full 3D · Fluid Silk Gradient · Liquid Glass · Expo FX
   ========================================================================= */

(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     DATA: Single Source of Truth (Zero Emojis in Gear)
     ----------------------------------------------------------------------- */
  const CAPABILITIES = {
    design: {
      tag: "DESIGN & GRAPHICS // 04 CERTS",
      tagClass: "",
      emblem: null,
      headline: "썸네일부터 브랜딩까지\n스스로 만드는 시각 역량",
      chips: ["GTQ 1급", "GTQi 1급", "컴퓨터그래픽스운용기능사", "GTQ 2급"],
      desc: "분당아람고등학교 커뮤니케이션디자인과 졸업과 4종의 그래픽 관련 자격증을 통해, 유튜브 썸네일·채널 아트·편집 디자인을 독자적으로 소화합니다.",
      bullets: [
        "Photoshop (GTQ 1급 · 2급)",
        "Illustrator (GTQi 1급)",
        "국가기술자격 컴퓨터그래픽스운용기능사",
        "커뮤니케이션디자인과 전공 기초"
      ],
      ctaLabel: "위키에서 자격증 보기",
      ctaTab: "wiki"
    },
    multi: {
      tag: "NEW MEDIA & MULTI-SKILLS",
      tagClass: "",
      emblem: null,
      headline: "영상 전공 + 오피스 +\n바리스타까지 다재다능",
      chips: ["동아방송예대 뉴미디어콘텐츠과", "ITQ A등급", "바리스타 2급", "ISTP"],
      desc: "백석예술대 영상미디어학과를 거쳐 동아방송예술대 뉴미디어콘텐츠과에 재학 중이며, 콘텐츠 기획·문서화·라이프스타일까지 폭넓은 역량을 갖췄습니다.",
      bullets: [
        "동아방송예술대학교 뉴미디어콘텐츠과 재학",
        "ITQ A등급 (오피스 문서 기획·정리)",
        "바리스타 2급 (다방면 실무 감각)",
        "과거 유튜브 채널 성장 & 수익창출 경험"
      ],
      ctaLabel: "서사 타임라인 보기",
      ctaTab: "overview",
      ctaScroll: "#journey-section"
    },
    ow2: {
      tag: "OVERWATCH 2 // MASTER TIER",
      tagClass: "cap-vis-tag--ow",
      emblem: "./assets/tier-ow2-master.svg",
      headline: "탱커 · 딜러 · 6대6\n전 포지션 MASTER",
      chips: ["윈스턴", "오리사", "디바", "캐서디", "겐지", "소전"],
      desc: "탱커 마스터 5, 딜러 마스터 5, 6대6 마스터를 달성하며 폭넓은 영웅 이해도와 안정적인 게임 메이킹 실력을 보유하고 있습니다.",
      bullets: [
        "탱커 마스터 5 / 딜러 마스터 5 / 6대6 마스터",
        "Tank Most: 윈스턴 · 오리사 · 디바",
        "DPS Most: 캐서디 · 겐지 · 소전",
        "인게임 감도: DPI 1600 × IG 10.5 (eDPI 16,800)"
      ],
      ctaLabel: "마우스 & 감도 세팅 보기",
      ctaTab: "gear",
      ctaGear: "mouse"
    },
    val: {
      tag: "VALORANT // ASCENDANT 1",
      tagClass: "cap-vis-tag--val",
      emblem: "./assets/tier-val-ascendant.svg",
      headline: "시즌 9 액트 3\n초월자 1 (ASCENDANT 1)",
      chips: ["피닉스", "제트", "아이소", "DPI 1600 × IG 0.8"],
      desc: "타격대 포지션을 중심으로 과감한 엔트리와 교전 주도권을 쥐는 공격적인 에임 플레이가 강점입니다.",
      bullets: [
        "최고 티어: 시즌 9 액트 3 초월자 1",
        "Most Agents: 피닉스 · 제트 · 아이소",
        "인게임 감도: DPI 1600 × IG 0.8 (eDPI 1,280)",
        "360Hz Alienware + Wooting 80HE + Glass Pad"
      ],
      ctaLabel: "3D 데스크 셋업 확인",
      ctaTab: "gear",
      ctaGear: "monitors"
    }
  };

  const GEAR_DATA = {
    pc: {
      id: "pc",
      num: "01",
      category: "PC TOWER",
      title: "본체 세팅",
      thumb: "./assets/gear-pc.svg",
      subtitle: "ZALMAN N30 파노라마 어항 케이스 · Ryzen 7 9800X3D & RTX 5070",
      wide: true,
      specs: [
        { k: "CPU", v: "AMD Ryzen 7 9800X3D" },
        { k: "Cooler", v: "JIUSHARK JK-360 Crescent ARGB" },
        { k: "Motherboard", v: "ASUS TUF Gaming B650M-E WIFI" },
        { k: "RAM", v: "DDR5-5600 CL46 32GB (16GB×2)" },
        { k: "GPU", v: "ZOTAC RTX 5070 SOLID OC 12GB" },
        { k: "SSD", v: "HIKSEMI FUTURE NVMe 2TB" },
        { k: "Case", v: "ZALMAN N30 140 PLUS" },
        { k: "Power", v: "ENTIS EG 750W 80PLUS GOLD" }
      ],
      footerNote: "8 COMPONENTS // 3D V-CACHE + GDDR7"
    },
    monitors: {
      id: "monitors",
      num: "02",
      category: "DUAL DISPLAY",
      title: "모니터 세팅",
      thumb: "./assets/gear-monitors.svg",
      subtitle: "초고주사율 360Hz 메인 FPS 디스플레이와 144Hz 서브 모니터링 듀얼 구성",
      specs: [
        { k: "Main Monitor", v: "DELL ALIENWARE AW2523HF (FHD · 360Hz)" },
        { k: "Sub Monitor", v: "BENQ XL2411K (FHD · 144Hz)" },
        { k: "Setup Role", v: "메인 경쟁전 FPS + 서브 방송·편집 모니터링" }
      ],
      footerNote: "DUAL ESPORTS PANEL // 360Hz + 144Hz"
    },
    keyboard: {
      id: "keyboard",
      num: "03",
      category: "RAPID TRIGGER KEYBOARD",
      title: "키보드 세팅",
      thumb: "./assets/gear-keyboard.svg",
      subtitle: "아날로그 홀 이펙트 스위치와 10-세그먼트 LED 바를 갖춘 80% 텐키리스",
      specs: [
        { k: "Model", v: "WOOTING 80HE" },
        { k: "Layout", v: "80% Compact TKL (10-Zone LED Bar)" },
        { k: "Highlight", v: "Rapid Trigger · 초저지연 자기축 게이밍 최적화" }
      ],
      footerNote: "HALL EFFECT // RAPID TRIGGER READY"
    },
    mouse: {
      id: "mouse",
      num: "04",
      category: "MOUSE, GLASS PAD & SENSITIVITY",
      title: "마우스 & 감도 세팅",
      thumb: "./assets/gear-mouse.svg",
      subtitle: "초경량 게이밍 마우스와 하츠네 미쿠 글래스 패드의 정밀 슬라이딩 조합",
      specs: [
        { k: "Main Mouse", v: "WLMOUSE BEAST X MINI" },
        { k: "Mouse Pad", v: "WALLHACK SP-004 × HATSUNE MIKU" }
      ],
      sensitivity: [
        { label: "MOUSE BASE", value: "1600 DPI · 1000Hz" },
        { label: "OVERWATCH 2", value: "IG 10.5 (eDPI 16,800)" },
        { label: "VALORANT", value: "IG 0.8 (eDPI 1,280)" }
      ],
      footerNote: "PRO GAMING MOUSE + GLASS PAD"
    },
    audio: {
      id: "audio",
      num: "05",
      category: "BROADCAST AUDIO CHAIN",
      title: "오디오 세팅",
      thumb: "./assets/gear-audio.svg",
      subtitle: "프리앰프 내장 SHURE SM7dB 다이나믹 마이크 & 스튜디오 오디오 체인",
      specs: [
        { k: "Mic", v: "SHURE SM7dB" },
        { k: "Mic Arm", v: "RODE PSA1+" },
        { k: "Audio Interface", v: "Audient iD14 MK2" },
        { k: "Sound Card", v: "SOUND BLASTER X G1" },
        { k: "Earphones", v: "APPLE EARPODS" }
      ],
      footerNote: "5 AUDIO UNITS // STUDIO VOICE CHAIN"
    }
  };

  const FOOTNOTES = {
    1: {
      title: "분당아람고등학교",
      body: "구 성남금융고등학교. 입학할 당시에는 성남금융고였으나 2023년(고3) 교명이 변경되면서 분당아람고등학교 제1회 졸업생이 되었다."
    },
    2: {
      title: "병역 상세",
      body: "군사교육소집제외대상"
    }
  };

  /* -----------------------------------------------------------------------
     1. Liquid Rippling Deep-Space Cosmic Nebula Gradient (Rich Black Void + Ultra-Soft Wave Diffusion)
     ----------------------------------------------------------------------- */
  function initHeroFluidGradient() {
    const canvas = document.getElementById("heroMeshCanvas");
    const heroBox = document.getElementById("heroCanvas");
    if (!canvas || !heroBox) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const stars = Array.from({ length: 54 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.15,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4
    }));

    const resize = () => {
      const rect = heroBox.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.max(320, rect.width || window.innerWidth);
      h = Math.max(320, rect.height || window.innerHeight * 0.85);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let targetX = 0.5;
    let targetY = 0.45;
    let mx = 0.5;
    let my = 0.45;

    window.addEventListener(
      "mousemove",
      (e) => {
        const rect = heroBox.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      },
      { passive: true, capture: true }
    );

    // Helper: ultra-soft elliptical nebula wave cloud with zero visible hard border
    function drawNebulaWave(cx, cy, rx, ry, rot, r, g, b, peakAlpha) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${peakAlpha})`);
      grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, ${(peakAlpha * 0.62).toFixed(3)})`);
      grad.addColorStop(0.58, `rgba(${r}, ${g}, ${b}, ${(peakAlpha * 0.22).toFixed(3)})`);
      grad.addColorStop(0.84, `rgba(${r}, ${g}, ${b}, ${(peakAlpha * 0.05).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawFrame(t) {
      // Extra-silky fluid low-pass damping so changes ripple like slow cosmic water
      mx += (targetX - mx) * 0.028;
      my += (targetY - my) * 0.028;

      const time = t * 0.00038;
      const sx = mx - 0.5;
      const sy = my - 0.5;

      // 1) Vast Deep-Space Black Void Base (Strong Black Dominance!)
      ctx.globalCompositeOperation = "source-over";
      const voidGrad = ctx.createLinearGradient(0, 0, w, h);
      voidGrad.addColorStop(0, "#020308");
      voidGrad.addColorStop(0.5, "#05060E");
      voidGrad.addColorStop(1, "#020206");
      ctx.fillStyle = voidGrad;
      ctx.fillRect(0, 0, w, h);

      // 2) Overlapping Soft Liquid Cosmic Nebula Clouds (Deep Blue · Blue · Dark Gray · Purple · Point Magenta)
      ctx.globalCompositeOperation = "screen";

      // Deep Cosmic Navy Blue wave (drifts & ripples smoothly)
      drawNebulaWave(
        w * (0.22 + sx * 0.26 + Math.sin(time * 0.8) * 0.07),
        h * (0.28 + sy * 0.24 + Math.cos(time * 0.6) * 0.06),
        w * 0.68, h * 0.52,
        -0.35 + sx * 0.5 + Math.sin(time * 0.5) * 0.14,
        14, 48, 138, 0.52
      );

      // Cosmic Electric Blue atmospheric ripple
      drawNebulaWave(
        w * (0.76 - sx * 0.22 + Math.cos(time * 0.7) * 0.08),
        h * (0.34 + sy * 0.26 + Math.sin(time * 0.65) * 0.07),
        w * 0.6, h * 0.44,
        0.42 - sy * 0.45 + Math.cos(time * 0.55) * 0.12,
        30, 96, 232, 0.34
      );

      // Dark Cosmic Slate Gray volumetric mist
      drawNebulaWave(
        w * (0.5 + sx * 0.18 + Math.sin(time * 0.55) * 0.06),
        h * (0.56 - sy * 0.18 + Math.cos(time * 0.75) * 0.05),
        w * 0.72, h * 0.48,
        0.15 + sx * 0.3,
        42, 46, 68, 0.36
      );

      // Nebula Deep Violet / Purple silk ripple
      drawNebulaWave(
        w * (0.38 - sx * 0.28 + Math.cos(time * 0.9) * 0.08),
        h * (0.54 + sy * 0.22 + Math.sin(time * 0.8) * 0.07),
        w * 0.62, h * 0.46,
        -0.28 + sy * 0.5 + Math.sin(time * 0.6) * 0.15,
        112, 26, 206, 0.42
      );

      // Signature Point Magenta cosmic wave (gently follows mouse flow like liquid dye)
      drawNebulaWave(
        w * (0.64 + sx * 0.34 + Math.sin(time * 0.75) * 0.07),
        h * (0.42 + sy * 0.3 + Math.cos(time * 0.85) * 0.06),
        w * 0.58, h * 0.42,
        0.24 + sx * 0.55 - sy * 0.35,
        245, 36, 154, 0.44
      );

      // 3) Subtle Deep-Black Space Darkness Vignette to Keep Cosmos Rich & Moody
      ctx.globalCompositeOperation = "source-over";
      const darkVeil = ctx.createRadialGradient(
        w * (0.52 + sx * 0.12), h * (0.44 + sy * 0.12), w * 0.12,
        w * 0.5, h * 0.5, w * 0.85
      );
      darkVeil.addColorStop(0, "rgba(3, 4, 10, 0)");
      darkVeil.addColorStop(0.58, "rgba(3, 4, 10, 0.34)");
      darkVeil.addColorStop(1, "rgba(2, 2, 6, 0.86)");
      ctx.fillStyle = darkVeil;
      ctx.fillRect(0, 0, w, h);

      // 4) Delicate Distant Twinkling Space Stars
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 4 * st.speed + st.phase));
        const px = st.x * w - sx * 16;
        const py = st.y * h - sy * 12;
        ctx.fillStyle = `rgba(220, 232, 255, ${(tw * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }

  /* -----------------------------------------------------------------------
     2. Restored Crisp Electric Pointer Micro-Lightning + Original Bright Glow (Amplified Inside Hero!)
     ----------------------------------------------------------------------- */
  function initPointerLightningFX() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const canvas = document.getElementById("pointerFxCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let mx = w * 0.5;
    let my = h * 0.4;
    let active = false;
    let inHero = false;
    let lastMoveTime = 0;
    let curRadius = 62;
    const bolts = [];

    function checkInsideHero(x, y) {
      if (document.body.dataset.activeTab !== "overview") return false;
      const heroBox = document.getElementById("heroCanvas");
      if (!heroBox) return false;
      const r = heroBox.getBoundingClientRect();
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    }

    function spawnMicroBolt(x, y, energy = 1) {
      const angle = Math.random() * Math.PI * 2;
      const len = (20 + Math.random() * 30) * energy;
      const segments = 4 + Math.floor(Math.random() * 3);
      const pts = [{ x, y }];
      for (let i = 1; i <= segments; i++) {
        const t = i / segments;
        const spread = (1 - Math.abs(t - 0.5)) * 13;
        const px = x + Math.cos(angle) * len * t + (Math.random() - 0.5) * spread;
        const py = y + Math.sin(angle) * len * t + (Math.random() - 0.5) * spread;
        pts.push({ x: px, y: py });
      }
      bolts.push({
        pts,
        life: 1,
        decay: 0.08 + Math.random() * 0.075,
        width: 0.9 + Math.random() * 0.85
      });
    }

    window.addEventListener(
      "mousemove",
      (e) => {
        const dx = e.clientX - mx;
        const dy = e.clientY - my;
        const speed = Math.hypot(dx, dy);
        mx = e.clientX;
        my = e.clientY;
        active = true;
        inHero = checkInsideHero(mx, my);
        lastMoveTime = performance.now();

        if (speed > 3.2 && Math.random() < 0.64) {
          spawnMicroBolt(mx, my, Math.min(1.45, (inHero ? 1.05 : 0.85) + speed / 34));
        }
      },
      { passive: true, capture: true }
    );

    window.addEventListener("scroll", () => {
      if (active) inHero = checkInsideHero(mx, my);
    }, { passive: true });

    window.addEventListener("mouseleave", () => {
      active = false;
      inHero = false;
    });

    function tick(now) {
      ctx.clearRect(0, 0, w, h);

      const targetRadius = inHero ? 175 : 62;
      curRadius += (targetRadius - curRadius) * 0.1;

      if (active) {
        if (now - lastMoveTime < 1500 && Math.random() < 0.09) {
          spawnMicroBolt(mx, my, inHero ? 1.0 : 0.85);
        }

        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // Restored Bright Pointer Glow (Wider Volumetric Bloom Inside Hero Gradient!)
        const aura = ctx.createRadialGradient(mx, my, 0, mx, my, curRadius);
        aura.addColorStop(0, inHero ? "rgba(255, 255, 255, 0.32)" : "rgba(255, 255, 255, 0.26)");
        aura.addColorStop(0.28, inHero ? "rgba(255, 96, 192, 0.26)" : "rgba(255, 96, 192, 0.21)");
        aura.addColorStop(0.62, inHero ? "rgba(110, 88, 255, 0.11)" : "rgba(255, 46, 159, 0.07)");
        aura.addColorStop(1, "rgba(255, 46, 159, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mx, my, curRadius, 0, Math.PI * 2);
        ctx.fill();

        const coreR = inHero ? 14 : 10;
        const core = ctx.createRadialGradient(mx, my, 0, mx, my, coreR);
        core.addColorStop(0, "rgba(255, 255, 255, 0.62)");
        core.addColorStop(1, "rgba(255, 110, 196, 0)");
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(mx, my, coreR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Render Crisp Electric Micro-Lightning Bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life -= b.decay;
        if (b.life <= 0) {
          bolts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Outer Vivid Magenta Electric Halo
        ctx.beginPath();
        b.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.strokeStyle = `rgba(255, 46, 159, ${(b.life * 0.72).toFixed(2)})`;
        ctx.lineWidth = b.width * 3.2;
        ctx.stroke();

        // Crisp Bright White Electric Filament Core
        ctx.beginPath();
        b.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.strokeStyle = `rgba(255, 255, 255, ${(b.life * 0.96).toFixed(2)})`;
        ctx.lineWidth = b.width;
        ctx.stroke();
        ctx.restore();
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* -----------------------------------------------------------------------
     3. Apple-Style Scroll-Driven 3D Choreography Across ALL Tabs
     ----------------------------------------------------------------------- */
  let updateScrollFn = () => {};
  let scrollObserver = null;

  function observeScrollTargets(root = document) {
    const targets = root.querySelectorAll("[data-scroll-reveal]");
    if (!scrollObserver) {
      targets.forEach((el) => el.classList.add("is-in-view"));
      return;
    }
    targets.forEach((el) => {
      if (!el.dataset.scrollBound) {
        el.dataset.scrollBound = "1";
        scrollObserver.observe(el);
      }
    });
  }

  function initAppleScrollFX() {
    const ticksContainer = document.getElementById("rulerTicks");
    const indicator = document.getElementById("rulerIndicator");
    const heroCanvas = document.getElementById("heroCanvas");

    if (ticksContainer && indicator) {
      const totalTicks = 46;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < totalTicks; i++) {
        const tick = document.createElement("span");
        tick.className = i % 5 === 0 ? "ruler-tick is-major" : "ruler-tick";
        frag.appendChild(tick);
      }
      ticksContainer.appendChild(frag);
    }

    updateScrollFn = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

      if (ticksContainer && indicator) {
        const travel = Math.max(ticksContainer.clientHeight - 4, 0);
        indicator.style.transform = `translateY(${ratio * travel}px)`;
      }

      // Apple-Style Continuous Scrubbed 3D Hero Perspective on Scroll
      if (heroCanvas && document.body.dataset.activeTab === "overview") {
        const progress = Math.min(Math.max(y / 640, 0), 1);
        const scale = 1 - progress * 0.08;
        const rotX = progress * 10.5;
        const ty = progress * 28;
        const op = 1 - progress * 0.38;
        heroCanvas.style.transform = `perspective(1400px) translateY(${ty.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        heroCanvas.style.opacity = op.toFixed(3);
      }
    };

    window.addEventListener("scroll", updateScrollFn, { passive: true });
    window.addEventListener("resize", updateScrollFn, { passive: true });
    updateScrollFn();

    if ("IntersectionObserver" in window) {
      scrollObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in-view");
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
      );
    }
    observeScrollTargets(document);
  }

  /* -----------------------------------------------------------------------
     4. UNIVERSAL 3D Tilt + Scale on EVERY Box, Inner Box, Card, and Button!
     ----------------------------------------------------------------------- */
  const MICRO_BOX_SELECTOR = [
    ".hero-meta-strip",
    ".hero-meta-item",
    ".sym-chip",
    ".cert-pill",
    ".bento-proof-card",
    ".mini-char",
    ".cap-visual-box",
    ".cap-vis-chip",
    ".stat-block",
    ".polaroid-frame",
    ".mini-pill",
    ".wh-pill",
    ".wiki-story-card",
    ".wiki-char-item",
    ".wmg-item",
    ".wiki-fn-list li",
    ".infobox-top-cap",
    ".infobox-photo-frame",
    ".infobox-row",
    ".ib-pill",
    ".infobox-bottom-cap",
    ".lg-spec-row",
    ".lg-sens-box",
    ".sens-cell",
    ".spec-card-thumb",
    ".method-icon",
    ".wiki-sec-icon",
    ".wiki-cat-chip",
    ".pill-tag"
  ].join(", ");

  function attachFull3DInteractions(root = document) {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const active3DElements = new Set();

    function releaseStale3D(exceptEl = null) {
      active3DElements.forEach((el) => {
        if (el !== exceptEl && !el.matches(":hover")) {
          el.style.transition = "";
          el.style.transform = "";
          if (el.classList.contains("glass-surface")) {
            el.style.setProperty("--g-op", "0.42");
          }
          active3DElements.delete(el);
        }
      });
    }

    // 1) All Liquid Glass Surfaces, Wiki Game Cards & 3D Cert Cards (Never Stuck on Nested Hover!)
    root.querySelectorAll(".glass-surface, .wc-card.card-3d").forEach((panel) => {
      if (panel.dataset.glassBound) return;
      panel.dataset.glassBound = "1";

      const isNested3D = panel.classList.contains("wiki-game-card") || panel.classList.contains("wc-card");
      const isInfobox = panel.classList.contains("wiki-infobox");

      panel.addEventListener("mousemove", (e) => {
        // NEVER stopPropagation — keep window pointer FX & nested tracking 100% alive!
        const rect = panel.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        panel.style.setProperty("--gx", `${lx.toFixed(1)}px`);
        panel.style.setProperty("--gy", `${ly.toFixed(1)}px`);
        panel.style.setProperty("--g-op", "0.98");

        if (panel.classList.contains("card-3d")) {
          // If cursor is currently on a nested child 3D card/box inside this outer panel (except infobox), let inner tilt cleanly without fighting
          const nestedTarget = e.target.closest(".wiki-game-card, .wc-card");
          if (nestedTarget && nestedTarget !== panel && panel.contains(nestedTarget)) {
            panel.style.transition = "";
            panel.style.transform = "";
            active3DElements.delete(panel);
            return;
          }
          const nx = lx / rect.width - 0.5;
          const ny = ly / rect.height - 0.5;
          const isTall = isInfobox || panel.classList.contains("wiki-section");
          const strengthX = isInfobox ? 4.5 : isTall ? 7 : 15;
          const strengthY = isInfobox ? 5.5 : isTall ? 9 : 17;
          const scale = isInfobox ? 1.008 : isTall ? 1.015 : 1.032;
          const rx = (-ny * strengthX).toFixed(2);
          const ry = (nx * strengthY).toFixed(2);
          panel.style.transition = "transform 0.16s ease-out, border-color 0.35s ease, box-shadow 0.35s ease";
          panel.style.transform = `perspective(1250px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${isInfobox ? -3 : -8}px) translateZ(${isInfobox ? 8 : 16}px) scale(${scale})`;
          active3DElements.add(panel);
        }
        releaseStale3D(panel);
      });

      const resetPanel = () => {
        panel.style.setProperty("--g-op", "0.42");
        if (panel.classList.contains("card-3d")) {
          panel.style.transition = "";
          panel.style.transform = "";
        }
        active3DElements.delete(panel);
      };

      panel.addEventListener("mouseleave", resetPanel);
      panel.addEventListener("pointerleave", resetPanel);
    });

    // 2) ALL Small & Nested Boxes Inside Boxes (Smooth 3D Tilt + Scale, Zero Stuck States!)
    root.querySelectorAll(MICRO_BOX_SELECTOR).forEach((box) => {
      if (box.dataset.micro3dBound) return;
      box.dataset.micro3dBound = "1";
      box.classList.add("micro-3d");

      const insideInfobox = Boolean(box.closest(".wiki-infobox"));

      box.addEventListener("mousemove", (e) => {
        // NEVER stopPropagation — pointer FX & parent cards stay 100% responsive!
        // If hovering a deeper micro-3d child inside this box (e.g. .ib-pill inside .infobox-row), let the deepest child take priority
        const deeperMicro = e.target.closest(".micro-3d");
        if (deeperMicro && deeperMicro !== box && box.contains(deeperMicro)) {
          box.style.transition = "";
          box.style.transform = "";
          active3DElements.delete(box);
          return;
        }

        const rect = box.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const isTiny = rect.width < 130;
        const isPhotoFrame = box.classList.contains("infobox-photo-frame");
        const isInfoboxCapOrRow =
          box.classList.contains("infobox-row") ||
          box.classList.contains("infobox-top-cap") ||
          box.classList.contains("infobox-bottom-cap");

        const rx = (-ny * (isPhotoFrame ? 6 : isInfoboxCapOrRow ? 8 : isTiny ? 18 : 14)).toFixed(2);
        const ry = (nx * (isPhotoFrame ? 7 : isInfoboxCapOrRow ? 9 : isTiny ? 20 : 16)).toFixed(2);
        const sc = isPhotoFrame ? 1 : isInfoboxCapOrRow ? 1.018 : isTiny ? 1.08 : 1.045;
        const liftY = isPhotoFrame || isInfoboxCapOrRow ? 0 : -3;

        box.style.transition = "transform 0.14s ease-out, border-color 0.3s ease, box-shadow 0.3s ease";
        box.style.transform = `perspective(720px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${liftY}px) translateZ(14px) scale(${sc})`;
        active3DElements.add(box);
        releaseStale3D(box);
      });

      const resetBox = () => {
        box.style.transition = "";
        box.style.transform = "";
        active3DElements.delete(box);
      };

      box.addEventListener("mouseleave", resetBox);
      box.addEventListener("pointerleave", resetBox);
    });

    // 3) All Buttons & Tabs (.ui-btn) get Real Interactive 3D Rotation + Scale-Up!
    root.querySelectorAll(".ui-btn").forEach((btn) => {
      if (btn.dataset.btn3dBound || btn.classList.contains("wiki-sec-toggle")) return;
      btn.dataset.btn3dBound = "1";

      btn.addEventListener("mousemove", (e) => {
        // NEVER stopPropagation — keep window pointer lightning & glow moving freely!
        const rect = btn.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-ny * 17).toFixed(2);
        const ry = (nx * 19).toFixed(2);
        btn.style.transition = "transform 0.14s ease-out, opacity 0.3s ease, background 0.3s ease, box-shadow 0.3s ease";
        btn.style.transform = `perspective(650px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px) translateZ(16px) scale(1.08)`;
        active3DElements.add(btn);
      });

      const resetBtn = () => {
        btn.style.transition = "";
        btn.style.transform = "";
        active3DElements.delete(btn);
      };

      btn.addEventListener("mouseleave", resetBtn);
      btn.addEventListener("pointerleave", resetBtn);
    });

    // Safety sweep on window scroll / mouseout so NO element can EVER stay stuck tilted!
    if (!window.__gyuwon3DCleanupBound) {
      window.__gyuwon3DCleanupBound = true;
      const clearAllStale = () => {
        document.querySelectorAll(".card-3d, .micro-3d, .ui-btn").forEach((el) => {
          if (el.style.transform && !el.matches(":hover")) {
            el.style.transition = "";
            el.style.transform = "";
            if (el.classList.contains("glass-surface")) {
              el.style.setProperty("--g-op", "0.42");
            }
          }
        });
      };
      window.addEventListener("scroll", clearAllStale, { passive: true });
      document.addEventListener("mouseleave", clearAllStale);
    }
  }

  /* -----------------------------------------------------------------------
     5. SPA Tab Routing with Smooth 3D Start & End Spatial Transitions
     ----------------------------------------------------------------------- */
  let currentTab = "overview";
  let tabSwitchTimer = null;

  function switchTab(targetTab, options = {}) {
    if (!["overview", "gear", "wiki"].includes(targetTab)) targetTab = "overview";

    const currentPanel = document.querySelector(`.tab-panel[data-tab-panel="${currentTab}"]`);
    const nextPanel = document.querySelector(`.tab-panel[data-tab-panel="${targetTab}"]`);

    document.querySelectorAll(".nav-link[role='tab']").forEach((btn) => {
      const isMatch = btn.dataset.tabTarget === targetTab && !btn.dataset.scrollTarget;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    const finalizeSwitch = () => {
      currentTab = targetTab;
      document.body.dataset.activeTab = targetTab;

      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.remove("is-leaving");
        panel.classList.toggle("is-active", panel.dataset.tabPanel === targetTab);
      });

      if (nextPanel) {
        observeScrollTargets(nextPanel);
        nextPanel.querySelectorAll("[data-scroll-reveal]").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.95) {
            el.classList.add("is-in-view");
          }
        });
      }

      if (options.focusGear) {
        requestAnimationFrame(() => pinGear(options.focusGear));
      }

      if (options.scrollTarget) {
        requestAnimationFrame(() => {
          const el = document.querySelector(options.scrollTarget);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      } else if (!options.keepScroll) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      if (window.location.hash !== `#${targetTab}` && !options.skipHash) {
        history.replaceState(null, "", `#${targetTab}`);
      }

      requestAnimationFrame(updateScrollFn);
    };

    clearTimeout(tabSwitchTimer);
    if (currentTab !== targetTab && currentPanel && !options.instant) {
      currentPanel.classList.remove("is-active");
      currentPanel.classList.add("is-leaving");
      tabSwitchTimer = setTimeout(finalizeSwitch, 240);
    } else {
      finalizeSwitch();
    }
  }

  function initNavigation() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-tab-target]");
      if (!trigger) return;
      const targetTab = trigger.dataset.tabTarget;
      const scrollTarget = trigger.dataset.scrollTarget || null;
      const focusGear = trigger.dataset.focusGear || null;
      switchTab(targetTab, { scrollTarget, focusGear });
    });

    const gearTeaser = document.querySelector(".bento-card--gear-teaser");
    if (gearTeaser) {
      gearTeaser.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          switchTab("gear");
        }
      });
    }

    const initialHash = window.location.hash.replace("#", "");
    if (["overview", "gear", "wiki"].includes(initialHash)) {
      switchTab(initialHash, { skipHash: true, keepScroll: true, instant: true });
    }
  }

  /* -----------------------------------------------------------------------
     6. Interactive Capabilities Card
     ----------------------------------------------------------------------- */
  function renderCapability(key) {
    const data = CAPABILITIES[key];
    const visBox = document.getElementById("capVisualBox");
    const detBox = document.getElementById("capDetailBox");
    if (!data || !visBox || !detBox) return;

    const emblemHtml = data.emblem
      ? `<img src="${data.emblem}" alt="" class="cap-vis-emblem" />`
      : "";

    visBox.innerHTML = `
      <div class="cap-vis-top">
        <div>
          <div class="cap-vis-tag ${data.tagClass}">${data.tag}</div>
          <div class="cap-vis-main">${data.headline.replace(/\n/g, "<br/>")}</div>
        </div>
        ${emblemHtml}
      </div>
      <div class="cap-vis-chips">
        ${data.chips.map((chip) => `<span class="cap-vis-chip">${chip}</span>`).join("")}
      </div>
    `;

    const extraAttr = data.ctaScroll
      ? `data-scroll-target="${data.ctaScroll}"`
      : data.ctaGear
        ? `data-focus-gear="${data.ctaGear}"`
        : "";

    detBox.innerHTML = `
      <p class="cap-detail-desc">${data.desc}</p>
      <ul class="cap-detail-list">
        ${data.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
      <button class="btn-primary ui-btn" data-tab-target="${data.ctaTab}" ${extraAttr}>
        <span>${data.ctaLabel}</span>
        <span class="btn-sq btn-sq--accent" aria-hidden="true">→</span>
      </button>
    `;

    attachFull3DInteractions(visBox);
    attachFull3DInteractions(detBox);
  }

  function initCapabilities() {
    const buttons = document.querySelectorAll(".cap-item");
    if (!buttons.length) return;

    const activate = (btn) => {
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCapability(btn.dataset.cap);
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => activate(btn));
      btn.addEventListener("mouseenter", () => activate(btn));
    });

    renderCapability("design");
  }

  /* -----------------------------------------------------------------------
     7. Grounded 3D Desk Camera Orbit + Top-Most Zero-Scroll Liquid Glass HUD
     ----------------------------------------------------------------------- */
  let pinnedGearId = null;
  let hoveredGearId = null;
  let hoverLeaveTimer = null;

  function positionLiquidCard(gearId) {
    const card = document.getElementById("gearLiquidCard");
    const shell = document.getElementById("gearStageShell");
    const node = document.querySelector(`.gear-node[data-gear-id="${gearId}"]`);
    if (!card || !shell || !node || window.innerWidth <= 780) return;

    const sRect = shell.getBoundingClientRect();
    const nRect = node.getBoundingClientRect();
    const isWide = GEAR_DATA[gearId] && GEAR_DATA[gearId].specs.length >= 5;
    const cardW = Math.min(isWide ? 510 : 410, sRect.width - 32);
    const pad = 18;

    // Position cleanly to the RIGHT of the hovered gear silhouette (or cleanly adjacent left if right edge is tight)
    let left = nRect.right - sRect.left + 16;
    if (left + cardW > sRect.width - pad) {
      left = nRect.left - sRect.left - cardW - 16;
    }
    left = Math.max(pad, Math.min(left, sRect.width - cardW - pad));

    const centerY = nRect.top - sRect.top + nRect.height / 2;
    const minTop = Math.min(sRect.height * 0.45, 290);
    const maxTop = Math.max(sRect.height * 0.58, sRect.height - 230);
    const clampedTop = Math.max(minTop, Math.min(centerY, maxTop));

    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(clampedTop)}px`;
  }

  function renderLiquidCard(gearId) {
    const card = document.getElementById("gearLiquidCard");
    if (!card) return;

    const item = GEAR_DATA[gearId];
    if (!item) {
      card.classList.remove("is-visible");
      card.setAttribute("aria-hidden", "true");
      return;
    }

    const useGrid = item.specs.length >= 5;
    card.classList.toggle("is-wide-hud", useGrid);

    const pinBadge = pinnedGearId === gearId
      ? `<span class="lg-pin-badge">PINNED</span>`
      : `<span>LIQUID GLASS</span>`;

    const sensHtml = item.sensitivity
      ? `
        <div class="lg-sens-box">
          <div class="lg-sens-title">SENSITIVITY MATRIX // 감도 세팅</div>
          <div class="lg-sens-grid">
            ${item.sensitivity
              .map(
                (s) => `
              <div class="sens-cell">
                <span>${s.label}</span>
                <strong>${s.value}</strong>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    card.innerHTML = `
      <div class="lg-head">
        <span>${item.num} // ${item.category}</span>
        ${pinBadge}
      </div>
      <h2 class="lg-title">${item.title}</h2>
      <p class="lg-subtitle">${item.subtitle}</p>
      <ul class="lg-spec-list ${useGrid ? "lg-spec-list--grid" : ""}">
        ${item.specs
          .map(
            (s) => `
          <li class="lg-spec-row">
            <span class="lg-spec-k">${s.k}</span>
            <span class="lg-spec-v">${s.v}</span>
          </li>
        `
          )
          .join("")}
      </ul>
      ${sensHtml}
      <div class="lg-footer">
        <span>${item.footerNote}</span>
        <span>${pinnedGearId === gearId ? "클릭하여 고정 해제" : "클릭하여 고정"}</span>
      </div>
    `;

    positionLiquidCard(gearId);
    attachFull3DInteractions(card);
    card.setAttribute("aria-hidden", "false");
    card.classList.add("is-visible");
  }

  function syncGearVisualState() {
    const activeId = hoveredGearId || pinnedGearId;
    const canvas = document.getElementById("deskCanvas");
    const resetBtn = document.getElementById("stageResetBtn");
    const hint = document.getElementById("stageHint");

    if (canvas) {
      canvas.classList.toggle("has-focus", Boolean(activeId));
    }

    document.querySelectorAll(".gear-node").forEach((node) => {
      node.classList.toggle("is-focused", node.dataset.gearId === activeId);
    });

    document.querySelectorAll(".spec-card").forEach((card) => {
      card.classList.toggle("is-synced", card.dataset.gearId === activeId);
    });

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      const f = pill.dataset.gearFilter;
      const isSelected = pinnedGearId ? f === pinnedGearId : f === "all";
      pill.classList.toggle("is-active", isSelected);
    });

    if (resetBtn) {
      resetBtn.hidden = !pinnedGearId;
    }

    if (hint) {
      hint.textContent = pinnedGearId
        ? `${GEAR_DATA[pinnedGearId].title} 고정됨`
        : activeId
          ? `${GEAR_DATA[activeId].title} 표시 중`
          : "장비 실루엣에 포인터를 올려보세요";
    }

    renderLiquidCard(activeId);
  }

  function pinGear(gearId) {
    if (!gearId || gearId === "all") {
      pinnedGearId = null;
    } else {
      pinnedGearId = gearId;
    }
    hoveredGearId = null;
    syncGearVisualState();
  }

  function renderSpecCards() {
    const grid = document.getElementById("specCardsGrid");
    if (!grid) return;

    const order = ["pc", "monitors", "keyboard", "mouse", "audio"];
    grid.innerHTML = order
      .map((id) => {
        const g = GEAR_DATA[id];
        const rows = g.specs.map((s) => `<li><span>${s.k}</span><strong>${s.v}</strong></li>`).join("");
        const sensRows = g.sensitivity
          ? g.sensitivity.map((s) => `<li><span>SENS · ${s.label}</span><strong>${s.value}</strong></li>`).join("")
          : "";
        return `
          <article class="spec-card glass-surface card-3d scroll-3d ${g.wide ? "spec-card--wide" : ""}" data-scroll-reveal data-gear-id="${g.id}" tabindex="0">
            <div class="spec-card-head depth-layer-1">
              <div class="spec-card-thumb">
                <img src="${g.thumb}" alt="${g.title} 3D 실루엣" />
              </div>
              <div class="spec-card-title-wrap">
                <span class="spec-card-num">${g.num} // ${g.category}</span>
                <h3 class="spec-card-title">${g.title}</h3>
              </div>
            </div>
            <ul class="spec-card-list depth-layer-1">
              ${rows}
              ${sensRows}
            </ul>
          </article>
        `;
      })
      .join("");

    attachFull3DInteractions(grid);
    observeScrollTargets(grid);
  }

  function initGearStage() {
    renderSpecCards();

    const liquidCard = document.getElementById("gearLiquidCard");
    const nodes = document.querySelectorAll(".gear-node");

    const scheduleHoverClear = () => {
      clearTimeout(hoverLeaveTimer);
      hoverLeaveTimer = setTimeout(() => {
        hoveredGearId = null;
        syncGearVisualState();
      }, 180);
    };

    if (liquidCard) {
      liquidCard.addEventListener("mouseenter", () => {
        clearTimeout(hoverLeaveTimer);
      });
      liquidCard.addEventListener("mousemove", (e) => {
        if (!liquidCard.classList.contains("is-visible") || window.innerWidth <= 780) return;
        const rect = liquidCard.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-ny * 14).toFixed(2);
        const ry = (nx * 16).toFixed(2);
        liquidCard.style.transition = "transform 0.16s ease-out, opacity 0.45s var(--ease-expo), left 0.52s var(--ease-expo), top 0.52s var(--ease-expo)";
        liquidCard.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -50%, 16px) scale(1.02)`;
      });
      liquidCard.addEventListener("mouseleave", () => {
        liquidCard.style.transition = "";
        liquidCard.style.transform = "";
        if (!pinnedGearId) scheduleHoverClear();
      });
    }

    nodes.forEach((node) => {
      const id = node.dataset.gearId;
      node.addEventListener("mouseenter", () => {
        clearTimeout(hoverLeaveTimer);
        hoveredGearId = id;
        syncGearVisualState();
      });
      node.addEventListener("mouseleave", () => {
        if (!pinnedGearId) scheduleHoverClear();
      });
      node.addEventListener("focus", () => {
        clearTimeout(hoverLeaveTimer);
        hoveredGearId = id;
        syncGearVisualState();
      });
      node.addEventListener("blur", () => {
        if (!pinnedGearId) scheduleHoverClear();
      });
      node.addEventListener("click", () => {
        clearTimeout(hoverLeaveTimer);
        pinnedGearId = pinnedGearId === id ? null : id;
        hoveredGearId = null;
        syncGearVisualState();
      });
    });

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => pinGear(pill.dataset.gearFilter));
    });

    const resetBtn = document.getElementById("stageResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => pinGear(null));
    }

    document.querySelectorAll(".spec-card").forEach((card) => {
      const id = card.dataset.gearId;
      card.addEventListener("mouseenter", () => {
        clearTimeout(hoverLeaveTimer);
        hoveredGearId = id;
        syncGearVisualState();
      });
      card.addEventListener("mouseleave", () => {
        if (!pinnedGearId) scheduleHoverClear();
      });
      card.addEventListener("click", () => {
        pinGear(id);
        const stage = document.getElementById("gearStageShell");
        if (stage) stage.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    // Stronger True 3D Interactive Camera Orbit Rig on Desk Stage
    const canvas = document.getElementById("deskCanvas");
    const rig = document.getElementById("desk3dRig");
    if (canvas && rig && !window.matchMedia("(pointer: coarse)").matches) {
      canvas.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = (nx * 18).toFixed(2);
        const rotX = (-ny * 12).toFixed(2);
        rig.style.transition = "transform 0.16s ease-out";
        rig.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
      canvas.addEventListener("mouseleave", () => {
        rig.style.transition = "";
        rig.style.transform = "rotateX(0deg) rotateY(0deg)";
      });
    }

    window.addEventListener("resize", () => {
      const activeId = hoveredGearId || pinnedGearId;
      if (activeId) positionLiquidCard(activeId);
    });

    syncGearVisualState();
  }

  /* -----------------------------------------------------------------------
     8. Animated 3D Namuwiki Footnote Tooltips (Start & End Animations!) & Accordions
     ----------------------------------------------------------------------- */
  function initFootnotesAndWiki() {
    const tooltip = document.getElementById("fnTooltip");
    const tipHead = document.getElementById("fnTooltipHead");
    const tipBody = document.getElementById("fnTooltipBody");

    function showTooltip(btn) {
      const id = btn.dataset.fn;
      const data = FOOTNOTES[id];
      if (!data || !tooltip) return;

      tipHead.textContent = data.title;
      tipBody.textContent = data.body;

      const rect = btn.getBoundingClientRect();
      const tipW = Math.min(330, window.innerWidth - 24);
      let left = rect.left + rect.width / 2 - tipW / 2;
      left = Math.max(12, Math.min(left, window.innerWidth - tipW - 12));

      const tipH = tooltip.offsetHeight || 96;
      let top = rect.top - tipH - 12;
      if (top < 78) {
        top = rect.bottom + 12;
      }
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
      tooltip.setAttribute("aria-hidden", "false");
      tooltip.classList.add("is-open");
    }

    function hideTooltip() {
      if (!tooltip) return;
      tooltip.classList.remove("is-open");
      tooltip.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("mouseover", (e) => {
      const ref = e.target.closest(".fn-ref");
      if (ref) showTooltip(ref);
    });

    document.addEventListener("mouseout", (e) => {
      const ref = e.target.closest(".fn-ref");
      if (ref) hideTooltip();
    });

    document.addEventListener("click", (e) => {
      const ref = e.target.closest(".fn-ref");
      if (!ref) return;
      e.preventDefault();
      hideTooltip();
      const fnId = ref.dataset.fn;
      switchTab("wiki", { scrollTarget: `#fn-item-${fnId}` });

      setTimeout(() => {
        document.querySelectorAll(".wiki-fn-list li").forEach((li) => li.classList.remove("is-highlighted"));
        const targetLi = document.getElementById(`fn-item-${fnId}`);
        if (targetLi) {
          targetLi.classList.add("is-highlighted");
          setTimeout(() => targetLi.classList.remove("is-highlighted"), 2600);
        }
      }, 420);
    });

    document.querySelectorAll(".wiki-sec-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = btn.closest(".wiki-section");
        if (!sec) return;
        const isCollapsed = sec.classList.toggle("is-collapsed");
        btn.setAttribute("aria-expanded", String(!isCollapsed));
        const icon = btn.querySelector(".wiki-toggle-icon");
        if (icon) icon.textContent = isCollapsed ? "+" : "−";
      });
    });

    // Dedicated Independent Mouse-Wheel Scroll Anywhere Over Wiki Right Profile Card + Reset Tilts on Scroll
    const infobox = document.querySelector(".wiki-infobox");
    const scrollBody = document.querySelector(".infobox-scroll-body");
    if (infobox && scrollBody) {
      scrollBody.addEventListener(
        "scroll",
        () => {
          scrollBody.querySelectorAll(".micro-3d").forEach((el) => {
            if (el.style.transform) {
              el.style.transition = "";
              el.style.transform = "";
            }
          });
        },
        { passive: true }
      );

      infobox.addEventListener(
        "wheel",
        (e) => {
          if (window.innerWidth <= 1120) return;
          const maxScroll = scrollBody.scrollHeight - scrollBody.clientHeight;
          if (maxScroll <= 0) return;
          const atTop = scrollBody.scrollTop <= 0;
          const atBottom = Math.ceil(scrollBody.scrollTop) >= maxScroll;
          const wantsDown = e.deltaY > 0;
          const wantsUp = e.deltaY < 0;
          if ((wantsDown && !atBottom) || (wantsUp && !atTop)) {
            e.preventDefault();
            scrollBody.scrollTop = Math.max(0, Math.min(maxScroll, scrollBody.scrollTop + e.deltaY));
          }
        },
        { passive: false }
      );
    }
  }

  /* -----------------------------------------------------------------------
     BOOT
     ----------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initHeroFluidGradient();
    initPointerLightningFX();
    initAppleScrollFX();
    initNavigation();
    initCapabilities();
    initGearStage();
    attachFull3DInteractions(document);
    initFootnotesAndWiki();
  });
})();
