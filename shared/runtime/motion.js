// Shared motion helpers for the SDLC series. Copied into each video's assets/.
// Everything is built once at load time and driven by one paused GSAP timeline,
// so every frame is seekable and deterministic.
window.HFMotion = function (tl) {
  const $$ = (q) => (typeof q === "string" ? Array.from(document.querySelectorAll(q)) : [].concat(q));
  const m = {
    $$,
    popIn: (el, at, extra = {}) =>
      tl.fromTo(el, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.8)", ...extra }, at),
    slideIn: (el, at, x = -60, extra = {}) =>
      tl.fromTo(el, { x, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out", ...extra }, at),
    pulse: (el, at, s = 1.1) => tl.to(el, { scale: s, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" }, at),
    shake: (el, at) => tl.to(el, { x: 10, duration: 0.06, yoyo: true, repeat: 5, ease: "sine.inOut" }, at),
    headIn: (el, at) => tl.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, at),
    capIn: (el, at) => tl.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, at),
    capOut: (el, at) => tl.to(el, { y: -30, opacity: 0, duration: 0.35, ease: "power2.in" }, at),
    fadeIn: (el, at, d = 0.4) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d }, at),
    fadeOut: (el, at, d = 0.3) => tl.to(el, { opacity: 0, duration: d }, at),
    // hidden until a later tween reveals it (a 0-length fromTo is the baseline)
    hide: (el, props = {}) => tl.fromTo(el, { opacity: 0, ...props }, { opacity: 0, ...props, duration: 0.01 }, 0),
    // left-to-right progress fill inside a .phase card
    fill: (el, at, d = 0.9) =>
      tl.fromTo(el, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: d, ease: "power1.inOut" }, at),
    // straight move of an absolutely placed element, fading at both ends
    travel: (el, at, dx, dy, dur, ease = "power1.inOut") => {
      tl.fromTo(el, { x: 0, y: 0, opacity: 0 }, { x: dx, y: dy, duration: dur, ease }, at);
      tl.to(el, { opacity: 1, duration: 0.1 }, at);
      tl.to(el, { opacity: 0, duration: 0.1 }, at + dur - 0.1);
    },
    // a fresh dot that moves from (x1,y1) to (x2,y2)
    drop: (wrap, at, x1, y1, x2, y2, dur = 0.5, color) => {
      const d = document.createElement("div");
      d.className = "dot";
      Object.assign(d.style, { left: x1 + "px", top: y1 + "px" });
      if (color) d.style.background = color;
      wrap.appendChild(d);
      m.travel(d, at, x2 - x1, y2 - y1, dur);
      return d;
    },
    // a fresh dot that follows an SVG path (MotionPathPlugin), start→end in [0,1]
    follow: (wrap, at, path, dur, start = 0, end = 1, color) => {
      const d = document.createElement("div");
      d.className = "dot";
      d.style.left = "0px";
      d.style.top = "0px";
      d.style.margin = "0";
      d.style.opacity = "0";
      if (color) d.style.background = color;
      wrap.appendChild(d);
      tl.fromTo(
        d,
        { opacity: 0 },
        { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], start, end }, duration: dur, ease: "none", immediateRender: false },
        at
      );
      tl.to(d, { opacity: 1, duration: 0.1 }, at);
      tl.to(d, { opacity: 0, duration: 0.15 }, at + dur - 0.15);
      return d;
    },
    ripple: (wrap, x, y, at, size = 240) => {
      const r = document.createElement("div");
      r.className = "ripple";
      Object.assign(r.style, { left: x - size / 2 + "px", top: y - size / 2 + "px", width: size + "px", height: size + "px" });
      r.style.opacity = "0";
      wrap.appendChild(r);
      tl.fromTo(r, { scale: 0.7, opacity: 0.8 }, { scale: 1.8, opacity: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, at);
    },
    // draw an SVG stroke from nothing
    draw: (el, at, dur = 0.8, ease = "power2.inOut") => {
      $$(el).forEach((ln) => {
        const len = ln.getTotalLength();
        ln.setAttribute("stroke-dasharray", `${len} ${len}`);
        tl.fromTo(ln, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: dur, ease }, at);
      });
    },

    // ---- pieces every video in the series shares ----
    // background drift (two grid cells over the loop) + scene wipes at each cut
    frame: (duration, cuts) => {
      tl.fromTo("#bg", { backgroundPosition: "0px 0px, 0px 0px, 0px 0px" }, { backgroundPosition: "0px 0px, 0px -180px, 0px -180px", duration, ease: "none" }, 0);
      const wipes = $$(".wipe");
      cuts.forEach((t, i) => {
        tl.fromTo(wipes[i], { yPercent: 100 }, { yPercent: 0, duration: 0.4, ease: "power3.in" }, t - 0.4);
        tl.to(wipes[i], { yPercent: -100, duration: 0.4, ease: "power3.out" }, t);
      });
    },
    // title card: frame 0 is fully composed (so the loop can land on it); small idle moves after
    title: (scope, at = 0.8) => {
      tl.to(`${scope} .t-icon`, { y: -26, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.12 }, at);
      tl.to(`${scope} .t-chip`, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.25 }, at + 0.9);
    },
    // summary: header, two cards, their lines one by one, then the next-episode pill
    summary: (scope, at) => {
      m.headIn(`${scope} .head`, at + 0.2);
      $$(`${scope} .sum-card`).forEach((c, i) => {
        m.slideIn(c, at + 0.6 + i * 1.6, 80);
        tl.fromTo(c.querySelectorAll("li"), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power3.out", stagger: 0.35 }, at + 1.0 + i * 1.6);
      });
      m.popIn(`${scope} .next > *`, at + 4.4);
    },
  };
  return m;
};
