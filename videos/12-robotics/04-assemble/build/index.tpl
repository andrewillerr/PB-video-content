<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=1080, height=1920">
    <title>หุ่นยนต์ สพฐ. ระดับกลาง ตอนที่ 2 — ประกอบตัวหุ่นยนต์ 10 ขั้นตอน</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <link rel="stylesheet" href="shared/runtime/theme.css">
    <style>
      @font-face { font-family: "Prompt"; font-weight: 400; src: url("shared/fonts/prompt-thai-400-normal.woff2") format("woff2"); unicode-range: U+0E00-0E7F; }
      @font-face { font-family: "Prompt"; font-weight: 600; src: url("shared/fonts/prompt-thai-600-normal.woff2") format("woff2"); unicode-range: U+0E00-0E7F; }
      @font-face { font-family: "Prompt"; font-weight: 700; src: url("shared/fonts/prompt-thai-700-normal.woff2") format("woff2"); unicode-range: U+0E00-0E7F; }
      @font-face { font-family: "Mali"; font-weight: 600; src: url("shared/fonts/mali-thai-600-normal.woff2") format("woff2"); unicode-range: U+0E00-0E7F; }
      @font-face { font-family: "Mali"; font-weight: 700; src: url("shared/fonts/mali-thai-700-normal.woff2") format("woff2"); unicode-range: U+0E00-0E7F; }
      @font-face { font-family: "Mali"; font-weight: 600; src: url("shared/fonts/mali-latin-600-normal.woff2") format("woff2"); unicode-range: U+0000-00FF, U+2000-206F; }
      @font-face { font-family: "Mali"; font-weight: 700; src: url("shared/fonts/mali-latin-700-normal.woff2") format("woff2"); unicode-range: U+0000-00FF, U+2000-206F; }
      @font-face { font-family: "JetBrains Mono"; font-weight: 500; src: url("shared/fonts/jetbrains-mono-latin-500-normal.woff2") format("woff2"); }
      @font-face { font-family: "JetBrains Mono"; font-weight: 700; src: url("shared/fonts/jetbrains-mono-latin-700-normal.woff2") format("woff2"); }

      :root {
        --hand: "Mali", sans-serif;
        --sans: "Prompt", sans-serif;
        --mono: "JetBrains Mono", monospace;
        --ink: #1d2433;
        --yellow: #ffd84d;
        --navy: #16213a;
        --accent: #e8461e;
        --blue: #2563eb;
        --purple: #7c3aed;
        --teal: #0f766e;
        --ok: #16a34a;
        --soft: #374151;
        --dots: radial-gradient(#9aa3b2 1px, transparent 1.4px) 0 0 / 6px 6px;
      }

      #root, html, body { background: #f7f7f5; }
      #bg {
        background-color: #f7f7f5;
        background-image:
          radial-gradient(ellipse 75% 40% at 22% 18%, rgba(203, 213, 225, 0.35), transparent 70%),
          radial-gradient(ellipse 65% 35% at 80% 72%, rgba(203, 213, 225, 0.28), transparent 70%),
          radial-gradient(circle at 50% 45%, transparent 45%, rgba(148, 163, 184, 0.16) 100%),
          linear-gradient(rgba(180, 186, 198, 0.45) 2px, transparent 2px),
          linear-gradient(90deg, rgba(180, 186, 198, 0.45) 2px, transparent 2px);
        background-size: 100% 100%, 100% 100%, 100% 100%, 46px 46px, 46px 46px;
        background-position: 0 0, 0 0, 0 0, 10px 10px, 18px 18px;
      }
      .scene { z-index: 4; color: var(--ink); }
      #watermark { color: #2a3448; left: 477px; right: auto; text-align: left; }
      #wmlogo { position: absolute; left: 399px; top: 1672px; width: 64px; height: 64px; border-radius: 16px; z-index: 30; border: 3px solid #2a3448; object-fit: cover; }

      .ic svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 2.1; stroke-linecap: round; stroke-linejoin: round; } /* inline Lucide icons */
      .ic { display: block; flex: none; }

      /* ---------- mascot PB_1 → PB_2 → PB_3 (bottom left, feet y 1610) ---------- */
      #pbs { z-index: 3; pointer-events: none; }
      #pbshadow { position: absolute; left: 215px; top: 1594px; width: 350px; height: 36px; border-radius: 50%; background: rgba(148, 163, 184, 0.45); }
      #pbw { position: absolute; left: 190px; top: 1140px; width: 400px; height: 470px; transform-origin: 50% 100%; }
      #pbw img { position: absolute; bottom: 0; left: 50%; height: 470px; width: auto; max-width: none; transform: translateX(-50%); }

      /* ---------- centered header (LAYOUT-RULES 10.4.1 & 10.7) ---------- */
      .cover {
        position: absolute; left: 90px; right: 90px; top: 295px;
        text-align: center; font-family: var(--sans); font-weight: 700;
        font-size: 74px; line-height: 1.18; letter-spacing: -1.5px; color: var(--ink);
      }
      .cover em {
        font-family: Georgia, "Times New Roman", serif;
        font-style: italic; font-weight: 400; color: var(--accent); letter-spacing: 0;
      }
      .ribbon {
        position: absolute; left: 90px; right: 90px; top: 300px;
        display: flex; justify-content: center; align-items: center; gap: 16px;
        color: var(--ink); font-family: var(--sans); font-weight: 700;
        font-size: 66px; letter-spacing: -1px; line-height: 1.15; white-space: nowrap;
      }
      .ribbon .ic { width: 58px; height: 58px; }
      .desc {
        position: absolute; left: 90px; right: 90px; top: 416px;
        text-align: center; font-family: var(--hand); font-weight: 700;
        font-size: 35px; line-height: 1.38; color: var(--soft); white-space: nowrap;
      }

      /* ---------- print style cards & stickers ---------- */
      .card, .sticker {
        --fill: #fff;
        position: absolute;
        isolation: isolate;
        border: 4px solid var(--ink);
        border-radius: 28px;
        background: transparent;
        color: var(--ink);
      }
      .card::before, .sticker::before {
        content: ""; position: absolute; inset: 10px -10px -10px 10px;
        border-radius: inherit; background: var(--dots); z-index: -2;
      }
      .card::after, .sticker::after {
        content: ""; position: absolute; inset: 0;
        border-radius: inherit; background: var(--fill); z-index: -1;
      }
      .sticker {
        --fill: var(--yellow);
        display: flex; align-items: center; justify-content: center; gap: 12px;
        padding: 12px 26px; border-radius: 20px;
        font-family: var(--hand); font-weight: 700; font-size: 34px; line-height: 1.25;
        white-space: nowrap;
      }
      .sticker .ic { width: 40px; height: 40px; }

      .num-badge {
        display: inline-flex; align-items: center; justify-content: center;
        min-width: 52px; height: 42px; padding: 0 12px;
        border-radius: 12px; background: var(--navy); color: #fff;
        font-family: var(--mono); font-weight: 700; font-size: 28px; white-space: nowrap;
      }

      /* ---------- step card (right of the mascot, scenes 2-7) ---------- */
      .stepcard {
        left: 610px; top: 1175px; width: 280px; height: 330px;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 2px; text-align: center; padding: 16px 12px;
      }
      .stepcard .k { font-family: var(--hand); font-weight: 700; font-size: 32px; line-height: 1.3; color: var(--soft); }
      .stepcard .n { font-family: var(--mono); font-weight: 700; font-size: 132px; line-height: 1.02; letter-spacing: -4px; color: var(--accent); }
      .stepcard .n small { font-size: 48px; letter-spacing: 0; color: var(--soft); }
      .stepcard .t { font-family: var(--sans); font-weight: 700; font-size: 32px; line-height: 1.25; color: var(--ink); white-space: nowrap; }

      /* big brand logo (scenes 1 and 8) */
      .logo-big { left: 880px; top: 190px; width: 110px; height: 110px; padding: 0; border-radius: 22px; }
      .logo-big img { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 18px; object-fit: cover; z-index: 1; display: block; }


      /* ---------- Scene 1: cover ---------- */
      .cover { font-size: 70px; }
      .ep-badge { position: absolute; left: 90px; top: 196px; width: 300px; text-align: left; font-family: var(--hand); font-weight: 700; font-size: 34px; color: var(--soft); white-space: nowrap; }
      .hero-card { left: 125px; top: 520px; width: 760px; height: 300px; display: flex; align-items: center; justify-content: center; gap: 18px; padding: 0 22px; }
      .hero-card .h1i { display: block; height: 200px; width: auto; }
      .hero-card .h2i { display: block; height: 226px; width: auto; }
      .hero-arrow { width: 70px; height: 44px; flex: none; }
      .st-hook { left: 165px; top: 742px; z-index: 6; --fill: #fecaca; border-color: #b91c1c; color: #7f1d1d; }
      .topics { left: 125px; top: 852px; width: 760px; height: 204px; padding: 16px 34px; display: flex; flex-direction: column; justify-content: center; gap: 10px; }
      .tp { display: flex; align-items: center; gap: 18px; font-family: var(--sans); font-weight: 700; font-size: 34px; line-height: 1.2; white-space: nowrap; }
      .tp .bub { width: 50px; height: 50px; }
      .tp .bub .ic { width: 28px; height: 28px; }
      .tp .tn { font-family: var(--mono); font-size: 28px; color: var(--soft); }

      /* ---------- Scenes 2-5: assembly card (photo on top, step rows below) ---------- */
      .asm-card { left: 125px; top: 505px; width: 760px; height: 580px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px; }
      .asm-img { position: relative; flex: none; width: 100%; }
      .asm-img .pic { position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: 14px; }
      .asm-img img { display: block; max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; }
      .asm-img .pic.two img:first-child { max-width: 56%; }
      .asm-img .pic.two img:last-child { max-width: 40%; }
      .asm-rows { display: flex; flex-direction: column; gap: 6px; }
      .cs { display: flex; align-items: center; gap: 14px; height: 54px; padding: 0 12px; border: 3px solid var(--ink); border-radius: 18px; background: #f8fafc; font-family: var(--sans); font-weight: 700; font-size: 28px; letter-spacing: -0.3px; white-space: nowrap; }
      .cs .cn { width: 40px; height: 40px; border-radius: 50%; background: var(--navy); color: #fff; display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-size: 28px; flex: none; }
      .cs .cn.sub { background: var(--accent); }
      .cs .sz { font-family: var(--mono); font-size: 28px; color: var(--accent); }

      /* ---------- Scene 6: done + next + CTA ---------- */
      .done-card { left: 125px; top: 505px; width: 760px; height: 300px; display: flex; align-items: center; justify-content: center; padding: 0 22px; }
      .done-card img { display: block; height: 252px; width: auto; }
      .next-card { left: 125px; top: 828px; width: 760px; height: 130px; padding: 0 30px; display: flex; align-items: center; gap: 22px; }
      .next-card .bub { width: 70px; height: 70px; background: var(--accent); }
      .next-card .bub .ic { width: 40px; height: 40px; }
      .next-card .k { font-family: var(--hand); font-weight: 700; font-size: 28px; color: var(--soft); line-height: 1.2; }
      .next-card .p { font-family: var(--sans); font-weight: 700; font-size: 40px; line-height: 1.2; white-space: nowrap; }
      .cta-card { left: 125px; top: 985px; width: 760px; height: 150px; padding: 8px 36px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 2px; text-align: center; }
      .cta-card .k { font-family: var(--hand); font-weight: 700; font-size: 28px; line-height: 1.3; color: var(--soft); }
      .cta-card .p { font-family: var(--sans); font-weight: 700; font-size: 34px; line-height: 1.25; }
      .cta-card .u { font-family: var(--mono); font-weight: 700; font-size: 40px; line-height: 1.2; color: var(--accent); }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-fps="60" data-start="0" data-duration="@@TOTAL@@" data-width="1080" data-height="1920">
      <div id="bg" class="clip" data-start="0" data-duration="@@TOTAL@@" data-track-index="0"></div>

      <!-- Scene 1: cover — complete at t = 0 -->
      <div id="s1" class="clip scene" data-start="@@S:s1@@" data-duration="@@D:s1@@" data-track-index="2">
        <div class="ep-badge">ตอนที่ 2 จาก 14</div>
        <h1 class="cover">ประกอบหุ่นยนต์<br><em>10 ขั้นตอน</em></h1>

        <div class="card hero-card">
          <img class="h1i" src="shared/illustrations/nkp-one/asm-motor.png" alt="">
          <svg class="hero-arrow" viewBox="0 0 70 44"><path d="M8 22 H62 M44 8 L64 22 L44 36" fill="none" stroke="#e8461e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <img class="h2i" src="shared/illustrations/nkp-one/asm-done.png" alt="">
        </div>
        <div class="sticker st-hook"><i class="ic" data-i="circle-help" style="color:#b91c1c"></i>จะยากไหมนะ?</div>

        <div class="card topics">
          <div class="tp r1"><span class="bub" style="background:#e8461e"><i class="ic" data-i="cog"></i></span><span class="tn">1–4</span><span>ติดมอเตอร์</span></div>
          <div class="tp r2"><span class="bub" style="background:#2563eb"><i class="ic" data-i="layers"></i></span><span class="tn">5–8</span><span>ทำโครง วางบอร์ด</span></div>
          <div class="tp r3"><span class="bub" style="background:#0f766e"><i class="ic" data-i="circle-dot"></i></span><span class="tn">9–10</span><span>เซนเซอร์ และล้อ</span></div>
        </div>

        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- Scene 2: steps 1-4 -->
      <div id="s2" class="clip scene" data-start="@@S:s2@@" data-duration="@@D:s2@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="cog" style="color: var(--accent)"></i>ช่วงที่ 1 · ติดมอเตอร์</div>
        <div class="desc">ทำให้ครบทั้ง 4 ล้อ</div>
        <div class="card asm-card">
          <div class="asm-img" style="height: 300px"><div class="pic"><img src="shared/illustrations/nkp-one/asm-motor.png" alt=""></div></div>
          <div class="asm-rows">
            <div class="cs c1"><span class="cn">1</span><span>ใส่มอเตอร์เข้าที่ครอบ</span></div>
            <div class="cs c2"><span class="cn">2</span><span>สอดสกรู <span class="sz">M3×12</span> จากด้านล่าง</span></div>
            <div class="cs c3"><span class="cn">3</span><span>ใส่น็อตล็อกสกรู</span></div>
            <div class="cs c4"><span class="cn">4</span><span>ทำแบบนี้ให้ครบทั้ง 4 ล้อ</span></div>
          </div>
        </div>
        <div class="card stepcard"><div class="k">ช่วงที่</div><div class="n">1<small>/3</small></div><div class="t">ติดมอเตอร์</div></div>
      </div>

      <!-- Scene 3: steps 5-6 -->
      <div id="s3" class="clip scene" data-start="@@S:s3@@" data-duration="@@D:s3@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="layers" style="color: var(--blue)"></i>ช่วงที่ 2 · ทำโครง</div>
        <div class="desc">เสาพลาสติก 4 เสา</div>
        <div class="card asm-card">
          <div class="asm-img" style="height: 420px"><div class="pic"><img src="shared/illustrations/nkp-one/asm-posts.png" alt=""></div></div>
          <div class="asm-rows">
            <div class="cs c1"><span class="cn">5</span><span>ใส่เสาพลาสติก <span class="sz">20 mm</span> ครบ 4 เสา</span></div>
            <div class="cs c2"><span class="cn">6</span><span>ล็อกปลายเสาด้วยสกรู <span class="sz">M3×8</span></span></div>
          </div>
        </div>
        <div class="card stepcard"><div class="k">ช่วงที่</div><div class="n">2<small>/3</small></div><div class="t">ทำโครง</div></div>
      </div>

      <!-- Scene 4: steps 7-8 + place the board -->
      <div id="s4" class="clip scene" data-start="@@S:s4@@" data-duration="@@D:s4@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="layers" style="color: var(--blue)"></i>ช่วงที่ 2 · วางบอร์ด</div>
        <div class="desc">Step down · แผ่นบน · บอร์ดหลัก</div>
        <div class="card asm-card">
          <div class="asm-img" style="height: 360px">
            <div class="pic p1"><img src="shared/illustrations/nkp-one/asm-stepdown.png" alt=""></div>
            <div class="pic p2"><img src="shared/illustrations/nkp-one/asm-top.png" alt=""></div>
            <div class="pic p3"><img src="shared/illustrations/nkp-one/asm-board.png" alt=""></div>
          </div>
          <div class="asm-rows">
            <div class="cs c1"><span class="cn">7</span><span>ประกอบบอร์ด Step down <span class="sz">M3×6</span></span></div>
            <div class="cs c2"><span class="cn">8</span><span>ใส่เสาทองเหลือง ยึดแผ่นด้านบน</span></div>
            <div class="cs c3"><span class="cn sub">+</span><span>วางบอร์ดลงตัวหุ่น ล็อกน็อต <span class="sz">M3</span></span></div>
          </div>
        </div>
        <div class="card stepcard"><div class="k">ช่วงที่</div><div class="n">2<small>/3</small></div><div class="t">ทำโครง</div></div>
      </div>

      <!-- Scene 5: steps 9-10 -->
      <div id="s5" class="clip scene" data-start="@@S:s5@@" data-duration="@@D:s5@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="circle-dot" style="color: var(--teal)"></i>ช่วงที่ 3 · เซนเซอร์และล้อ</div>
        <div class="desc">ช่วงสุดท้ายแล้ว</div>
        <div class="card asm-card">
          <div class="asm-img" style="height: 300px">
            <div class="pic two p1"><img src="shared/illustrations/nkp-one/asm-sensor.png" alt=""><img src="shared/illustrations/nkp-one/asm-sensor2.png" alt=""></div>
            <div class="pic p2"><img src="shared/illustrations/nkp-one/asm-wheel.png" alt=""></div>
          </div>
          <div class="asm-rows">
            <div class="cs c1"><span class="cn">9</span><span>ติดเซนเซอร์ หันด้านเซนเซอร์ลงพื้น</span></div>
            <div class="cs c2"><span class="cn">10</span><span>ใส่ล้อ</span></div>
            <div class="cs c3"><span class="cn sub">•</span><span>ถอดยางล้อออกก่อน</span></div>
            <div class="cs c4"><span class="cn sub">•</span><span>ล็อกสกรูตัวหนอน <span class="sz">M4</span> เข้ากับมอเตอร์</span></div>
          </div>
        </div>
        <div class="card stepcard"><div class="k">ช่วงที่</div><div class="n">3<small>/3</small></div><div class="t">เซนเซอร์+ล้อ</div></div>
      </div>

      <!-- Scene 6: done + next episode + CTA -->
      <div id="s6" class="clip scene" data-start="@@S:s6@@" data-duration="@@D:s6@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="sparkles" style="color: var(--accent)"></i>ประกอบเสร็จแล้ว!</div>
        <div class="desc">ตัวหุ่นพร้อมสำหรับขั้นต่อสายไฟ</div>
        <div class="card done-card"><img src="shared/illustrations/nkp-one/asm-done.png" alt=""></div>
        <div class="card next-card">
          <span class="bub"><i class="ic" data-i="plug"></i></span>
          <div><div class="k">ตอนหน้า</div><div class="p">ต่อสายไฟมอเตอร์และเซนเซอร์</div></div>
        </div>
        <div class="card cta-card">
          <div class="k">สอบถามรายละเอียดเพิ่มเติม</div>
          <div class="p">ทักเพจ PrinceBot</div>
          <div class="u">princebotshop.com</div>
        </div>
        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- mascot: PB_1 (intro) → PB_2 (motors, frame) → PB_3 (board, wheels) → PB_1 (outro) -->
      <div id="pbs" class="clip" data-start="0" data-duration="@@TOTAL@@" data-track-index="3" data-layout-ignore>
        <div id="pbshadow"></div>
        <div id="pbw">
          <img id="pb1" src="shared/character/pb/pb1.png" alt="">
          <img id="pb2" src="shared/character/pb/pb2.png" alt="">
          <img id="pb3" src="shared/character/pb/pb3.png" alt="">
        </div>
      </div>
      <img id="wmlogo" class="clip" data-start="0" data-duration="@@TOTAL@@" data-track-index="4" data-layout-ignore src="shared/brand/princebot-logo.jpg" alt="">
      <div id="watermark" class="clip" data-start="0" data-duration="@@TOTAL@@" data-track-index="4">@princebot</div>
@@VOICE@@
      <!--SFX:start-->
      <!--SFX:end-->
    </div>

    <script src="shared/runtime/motion.js"></script>
    <script>
      const ICON = @@ICONS@@;
      document.querySelectorAll("[data-i]").forEach((el) => {
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${ICON[el.dataset.i]}</svg>`;
      });

      // ===== scene offsets (seconds from each scene start) — generated by build/build.mjs =====
      @@CUE@@

      const START = {};
      const DUR = {};
      document.querySelectorAll(".scene").forEach((el) => { START[el.id] = parseFloat(el.dataset.start); DUR[el.id] = parseFloat(el.dataset.duration); });
      const TOTAL = parseFloat(document.getElementById("root").dataset.duration);
      const A = (sid, key) => START[sid] + CUE[sid][key];

      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;

      const S = (id, q) => q.split(",").map((x) => `#${id} ${x.trim()}`).join(", ");
      const rise = (q, at, y = 32) => tl.from(q, { y, opacity: 0, duration: 0.45, ease: "power3.out" }, at);
      const head = (id) => {
        tl.from(S(id, ".ribbon"), { y: -24, opacity: 0, duration: 0.4, ease: "back.out(1.6)" }, A(id, "head"));
        tl.from(S(id, ".desc"), { y: 18, opacity: 0, duration: 0.35, ease: "power2.out" }, A(id, "head") + 0.14);
      };
      const step = (id) => rise(S(id, ".stepcard"), A(id, "step"), 36);
      const beat = (q, at, until, extra = {}) => {
        const n = Math.max(1, Math.floor((until - at) / 0.6));
        tl.to(q, { scale: 1.05, transformOrigin: "0% 50%", duration: 0.3, yoyo: true, repeat: n * 2 - 1, ease: "sine.inOut", ...extra }, at);
      };

      // ---------- Scene 1: cover (complete at t = 0; only emphasis motion) ----------
      gsap.set("#s1 .st-hook", { opacity: 0 });
      tl.to(S("s1", ".cover em"), { scale: 1.08, transformOrigin: "50% 50%", duration: 0.28, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", "ten"));
      tl.fromTo(S("s1", ".st-hook"), { opacity: 0, scale: 0.6, rotation: -8 }, { opacity: 1, scale: 1, rotation: -4, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, A("s1", "hook"));
      tl.to(S("s1", ".st-hook"), { opacity: 0, duration: 0.25 }, A("s1", "title") - 0.1);
      tl.to(S("s1", ".cover"), { scale: 1.04, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", "title"));
      tl.to(S("s1", ".ep-badge"), { x: 10, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", "title") + 0.3);
      tl.to(S("s1", ".hero-arrow"), { x: 8, duration: 0.3, yoyo: true, repeat: 11, ease: "sine.inOut" }, A("s1", "title") + 1.0);
      ["row1", "row2", "row3"].forEach((k, i) => {
        tl.to(S("s1", ".r" + (i + 1)), { scale: 1.07, transformOrigin: "20% 50%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", k));
      });
      tl.to(S("s1", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 7, ease: "sine.inOut" }, 0);

      // ---------- Scenes 2-5: assembly ----------
      const rows = (id, keys) => {
        keys.forEach((k, i) => {
          const at = A(id, k);
          tl.fromTo(S(id, ".c" + (i + 1)), { opacity: 0.3 }, { opacity: 1, duration: 0.4, ease: "power3.out" }, at);
          const next = i + 1 < keys.length ? A(id, keys[i + 1]) : START[id] + DUR[id] - 0.1;
          tl.to(S(id, ".c" + (i + 1)), { borderColor: "#e8461e", duration: 0.28, yoyo: true, repeat: Math.max(1, Math.min(5, Math.floor((next - at - 0.5) / 0.28) - 1)), ease: "sine.inOut" }, at + 0.45);
        });
      };
      const scene = (id, keys) => {
        head(id); step(id);
        rise(S(id, ".asm-card"), A(id, "card"));
        tl.to(S(id, ".asm-img .pic"), { y: -6, duration: 0.9, yoyo: true, repeat: Math.ceil(DUR[id] / 0.9), ease: "sine.inOut" }, A(id, "card") + 0.5);
        rows(id, keys);
      };
      scene("s2", ["c1", "c2", "c3", "c4"]);
      scene("s3", ["c1", "c2"]);
      scene("s4", ["c1", "c2", "c3"]);
      scene("s5", ["c1", "c2", "c3", "c4"]);
      // photo swaps (s4: Step down → top plate → board in body; s5: sensor → wheel)
      gsap.set("#s4 .p2, #s4 .p3, #s5 .p2", { opacity: 0 });
      gsap.set("#s4 .p1, #s5 .p1", { opacity: 0 });
      tl.to(S("s4", ".p1"), { opacity: 1, duration: 0.3 }, A("s4", "c1"));
      tl.to(S("s4", ".p1"), { opacity: 0, duration: 0.25 }, A("s4", "c2") - 0.05);
      tl.to(S("s4", ".p2"), { opacity: 1, duration: 0.3 }, A("s4", "c2"));
      tl.to(S("s4", ".p2"), { opacity: 0, duration: 0.25 }, A("s4", "c3") - 0.05);
      tl.to(S("s4", ".p3"), { opacity: 1, duration: 0.3 }, A("s4", "c3"));
      tl.to(S("s5", ".p1"), { opacity: 1, duration: 0.3 }, A("s5", "c1"));
      tl.to(S("s5", ".p1"), { opacity: 0, duration: 0.25 }, A("s5", "c2") - 0.05);
      tl.to(S("s5", ".p2"), { opacity: 1, duration: 0.3 }, A("s5", "c2"));

      // ---------- Scene 6: done + CTA ----------
      head("s6");
      rise(S("s6", ".done-card"), A("s6", "card"));
      tl.to(S("s6", ".done-card img"), { y: -8, duration: 0.7, yoyo: true, repeat: Math.ceil(DUR.s6 / 0.7), ease: "sine.inOut" }, A("s6", "card") + 0.5);
      rise(S("s6", ".next-card"), A("s6", "next"), 30);
      tl.to(S("s6", ".next-card .bub"), { rotation: 14, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut", transformOrigin: "50% 50%" }, A("s6", "next") + 0.5);
      rise(S("s6", ".cta-card"), A("s6", "cta"), 30);
      tl.to(S("s6", ".cta-card .u"), { scale: 1.08, transformOrigin: "50% 50%", duration: 0.28, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s6", "url"));
      tl.to(S("s6", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 9, ease: "sine.inOut" }, START.s6);

      // ---------- mascot swap PB_1 → PB_2 → PB_3 → PB_1 ----------
      gsap.set("#pb2, #pb3", { opacity: 0 });
      const swap = (from, to, at) => {
        tl.to(from, { opacity: 0, duration: 0.18 }, at);
        tl.to(to, { opacity: 1, duration: 0.18 }, at);
      };
      swap("#pb1", "#pb2", START.s2 - 0.05);
      swap("#pb2", "#pb3", START.s4 - 0.05);
      swap("#pb3", "#pb1", START.s6 - 0.05);

      // ===== talking motion, driven by the seek time (QUIET = pauses between voice lines) =====
      @@QUIET@@
      const CUTS = Object.keys(START).map((k) => START[k]).filter((t) => t > 0);
      const pbw = document.getElementById("pbw");
      const shadow = document.getElementById("pbshadow");
      const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
      const shiftAt = (t) => 150 * (1 - ease((t - (START.s2 - 0.1)) / 0.5) + ease((t - (START.s6 - 0.1)) / 0.5));
      const mascotAt = (t) => {
        const talking = t >= 0.12 && t < TOTAL - 1.4 && !QUIET.some(([a, b]) => t >= a && t < b);
        let sx = 1, sy = 1, rot = 0;
        if (talking) {
          const o = Math.abs(Math.sin(t * 11.3)) * (0.55 + 0.45 * Math.sin(t * 4.1 + 1.3));
          sx = 1 + 0.012 * o; sy = 1 - 0.028 * o; rot = Math.sin(t * 3.1) * 1.2;
        } else {
          sy = 1 + 0.01 * Math.sin(t * 2.2);
        }
        let hop = 0;
        for (const c of CUTS) { const d = t - c; if (d > 0 && d < 0.7) hop = Math.max(hop, Math.sin((Math.PI * d) / 0.7) * 24); }
        const sx0 = shiftAt(t);
        shadow.style.transform = `translateX(${sx0.toFixed(1)}px)`;
        pbw.style.transform = `translateX(${sx0.toFixed(1)}px) translateY(${(-hop).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      };
      window.addEventListener("hf-seek", (e) => mascotAt(e.detail.time));
      mascotAt(window.__hfThreeTime || 0);

      tl.set({}, {}, TOTAL);
    </script>
  </body>
</html>
