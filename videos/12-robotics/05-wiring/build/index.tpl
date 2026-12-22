<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=1080, height=1920">
    <title>หุ่นยนต์ สพฐ. ระดับกลาง ตอนที่ 3 — ต่อสายไฟให้หุ่นยนต์ละเอียดทุกเส้น</title>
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


      /* ---------- shared ---------- */
      .cover { font-size: 70px; }
      .ep-badge { position: absolute; left: 90px; top: 196px; width: 300px; text-align: left; font-family: var(--hand); font-weight: 700; font-size: 34px; color: var(--soft); white-space: nowrap; }
      .rg { transform-box: fill-box; }
      .bub { display: flex; align-items: center; justify-content: center; flex: none; border-radius: 50%; color: #fff; border: 3px solid var(--ink); }
      .bub .ic { width: 60%; height: 60%; }
      .pill { font-family: var(--sans); font-weight: 700; font-size: 30px; fill: #fff; }
      .lbl { font-family: var(--sans); font-weight: 700; font-size: 28px; fill: #475569; }
      .tg { font-family: var(--mono); font-weight: 700; font-size: 28px; fill: #fff; }
      .bd-card { left: 125px; top: 505px; width: 760px; height: 576px; padding: 14px 20px; }
      .bd-card svg { width: 720px; height: 548px; display: block; overflow: visible; }

      /* ---------- Scene 1 ---------- */
      .hero-card { left: 125px; top: 520px; width: 760px; height: 300px; display: flex; align-items: center; justify-content: center; gap: 14px; padding: 0 20px; }
      .hero-card img { display: block; width: auto; }
      .hero-card .i1 { height: 104px; } .hero-card .i2 { height: 150px; } .hero-card .i3 { height: 66px; }
      .plus { width: 54px; height: 54px; border-radius: 50%; background: var(--yellow); border: 4px solid var(--ink); display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-weight: 700; font-size: 36px; line-height: 1; flex: none; }
      .st-hook { left: 165px; top: 742px; z-index: 6; --fill: #fecaca; border-color: #b91c1c; color: #7f1d1d; }
      .topics { left: 125px; top: 852px; width: 760px; height: 204px; padding: 16px 34px; display: flex; flex-direction: column; justify-content: center; gap: 10px; }
      .tp { display: flex; align-items: center; gap: 18px; font-family: var(--sans); font-weight: 700; font-size: 34px; line-height: 1.2; white-space: nowrap; }
      .tp .bub { width: 50px; height: 50px; }
      .tp .bub .ic { width: 28px; height: 28px; }
      .tp .tn { font-family: var(--mono); font-size: 28px; color: var(--soft); }

      /* ---------- Scene 6: direction test ---------- */
      .dir-card { left: 125px; top: 505px; width: 760px; height: 576px; padding: 16px 20px; display: flex; flex-direction: column; gap: 14px; }
      .dir-top { display: flex; gap: 16px; height: 232px; }
      .dir-panel { flex: 1; border: 4px solid var(--ink); border-radius: 22px; background: #f8fafc; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
      .dir-panel .led { width: 70px; height: 70px; border-radius: 50%; border: 4px solid var(--ink); }
      .dir-panel .led.g { background: #22c55e; box-shadow: 0 0 22px 6px rgba(34,197,94,.55); }
      .dir-panel .led.r { background: #ef4444; box-shadow: 0 0 22px 6px rgba(239,68,68,.55); }
      .dir-panel .row { display: flex; align-items: center; gap: 14px; }
      .dir-panel .row .ic { width: 58px; height: 58px; }
      .dir-panel .t1 { font-family: var(--sans); font-weight: 700; font-size: 34px; line-height: 1.2; }
      .dir-panel .t2 { font-family: var(--sans); font-weight: 700; font-size: 38px; line-height: 1.2; }
      .dir-fix { display: flex; flex-direction: column; gap: 8px; }
      .fix-title { display: flex; align-items: center; gap: 12px; height: 58px; padding: 0 18px; border-radius: 18px; background: #b91c1c; color: #fff; font-family: var(--sans); font-weight: 700; font-size: 32px; white-space: nowrap; }
      .fix-title .ic { width: 36px; height: 36px; }
      .fx { display: flex; align-items: center; gap: 14px; height: 60px; padding: 0 16px; border: 3px solid var(--ink); border-radius: 18px; background: #f8fafc; font-family: var(--sans); font-weight: 700; font-size: 29px; white-space: nowrap; }
      .fx .ic { width: 34px; height: 34px; color: var(--accent); }
      .fx b { color: var(--accent); font-family: var(--mono); font-weight: 700; }

      /* ---------- Scene 9: checklist ---------- */
      .chk-card { left: 125px; top: 505px; width: 760px; height: 560px; padding: 22px 28px; display: flex; flex-direction: column; justify-content: center; gap: 22px; }
      .chk { display: flex; align-items: center; gap: 22px; padding: 0 6px; }
      .chk .bub { width: 84px; height: 84px; }
      .chk .bub .ic { width: 46px; height: 46px; }
      .chk .k { font-family: var(--sans); font-weight: 700; font-size: 42px; line-height: 1.2; }
      .chk .v { font-family: var(--hand); font-weight: 700; font-size: 32px; line-height: 1.3; color: var(--soft); white-space: nowrap; }
      .chk .v b { font-family: var(--mono); color: var(--accent); }
      .chk .ok { margin-left: auto; width: 50px; height: 50px; color: var(--ok); }

      /* ---------- Scene 10 ---------- */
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
        <div class="ep-badge">ตอนที่ 3 จาก 14</div>
        <h1 class="cover">ต่อสายไฟหุ่นยนต์<br><em>ละเอียดทุกเส้น</em></h1>
        <div class="card hero-card">
          <img class="i1" src="shared/illustrations/nkp-one/stepdown.png" alt="">
          <div class="plus">+</div>
          <img class="i2" src="shared/illustrations/nkp-one/board.png" alt="">
          <div class="plus">+</div>
          <img class="i3" src="shared/illustrations/nkp-one/motor.png" alt="">
        </div>
        <div class="sticker st-hook h1"><i class="ic" data-i="circle-x" style="color:#b91c1c"></i>ต่อผิดเส้นเดียว!</div>
        <div class="sticker st-hook h2"><i class="ic" data-i="repeat" style="color:#b91c1c"></i>เดินสลับข้าง</div>
        <div class="card topics">
          <div class="tp r1"><span class="bub" style="background:#e8461e"><i class="ic" data-i="zap"></i></span><span class="tn">1</span><span>ไฟเลี้ยง</span></div>
          <div class="tp r2"><span class="bub" style="background:#2563eb"><i class="ic" data-i="cog"></i></span><span class="tn">2</span><span>มอเตอร์</span></div>
          <div class="tp r3"><span class="bub" style="background:#0f766e"><i class="ic" data-i="circle-dot"></i></span><span class="tn">3</span><span>เซนเซอร์</span></div>
        </div>
        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- Scene 2: power wiring -->
      <div id="s2" class="clip scene" data-start="@@S:s2@@" data-duration="@@D:s2@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="zap" style="color: var(--accent)"></i>ไฟเลี้ยง · ผ่าน Step down</div>
        <div class="desc">แดงคือบวก ดำคือลบ ห้ามต่อสลับ</div>
        <div class="card bd-card">@@SVG:s2@@</div>
        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">1<small>/3</small></div><div class="t">ไฟเลี้ยง</div></div>
      </div>

      <!-- Scene 3: Step down module -->
      <div id="s3" class="clip scene" data-start="@@S:s3@@" data-duration="@@D:s3@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="zap" style="color: var(--accent)"></i>รู้จักบอร์ด Step down</div>
        <div class="desc">จอ · ปุ่ม · VR ปรับแรงดัน</div>
        <div class="card bd-card">@@SVG:s3@@</div>
        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">1<small>/3</small></div><div class="t">ไฟเลี้ยง</div></div>
      </div>

      <!-- Scene 4: motors, parallel -->
      <div id="s4" class="clip scene" data-start="@@S:s4@@" data-duration="@@D:s4@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="cog" style="color: var(--blue)"></i>มอเตอร์ · ต่อขนาน</div>
        <div class="desc">4 ตัว แบ่งสองฝั่ง ฝั่งละสองตัว</div>
        <div class="card bd-card">@@SVG:s4@@</div>
        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">2<small>/3</small></div><div class="t">มอเตอร์</div></div>
      </div>

      <!-- Scene 5: M1 / M2 terminal + robot top view -->
      <div id="s5" class="clip scene" data-start="@@S:s5@@" data-duration="@@D:s5@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="cog" style="color: var(--blue)"></i>ช่อง M1 และ M2</div>
        <div class="desc">มองหุ่นจากด้านบน ซ้าย M1 ขวา M2</div>
        <div class="card bd-card">@@SVG:s5@@</div>
        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">2<small>/3</small></div><div class="t">มอเตอร์</div></div>
      </div>

      <!-- Scene 6: direction test -->
      <div id="s6" class="clip scene" data-start="@@S:s6@@" data-duration="@@D:s6@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="play" style="color: var(--blue)"></i>ทดสอบทิศหมุน</div>
        <div class="desc">ต่อเสร็จแล้วลองหมุนดู</div>
        <div class="card dir-card">
          <div class="dir-top">
            <div class="dir-panel pf"><div class="led g"></div><div class="row"><i class="ic" data-i="arrow-up" style="color:#16a34a"></i><span class="t1">หมุนไปข้างหน้า</span></div><div class="t2" style="color:#16a34a">ไฟสีเขียว</div></div>
            <div class="dir-panel pb"><div class="led r"></div><div class="row"><i class="ic" data-i="arrow-down" style="color:#dc2626"></i><span class="t1">หมุนไปข้างหลัง</span></div><div class="t2" style="color:#dc2626">ไฟสีแดง</div></div>
          </div>
          <div class="dir-fix">
            <div class="fix-title"><i class="ic" data-i="triangle-alert"></i>สั่งเดินหน้า แต่ล้อถอยหลัง?</div>
            <div class="fx f1"><i class="ic" data-i="arrow-left-right"></i><span>สลับขั้วสายของมอเตอร์</span></div>
            <div class="fx f2"><b>ผิดทั้งฝั่ง</b><span>→ สลับสายที่ช่อง M1 หรือ M2</span></div>
            <div class="fx f3"><b>ผิดล้อเดียว</b><span>→ สลับสาย 2 เส้นของล้อนั้น</span></div>
          </div>
        </div>
        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">2<small>/3</small></div><div class="t">มอเตอร์</div></div>
      </div>

      <!-- Scene 7: sensors, count + panel -->
      <div id="s7" class="clip scene" data-start="@@S:s7@@" data-duration="@@D:s7@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="circle-dot" style="color: var(--teal)"></i>เซนเซอร์ 5 ตัว</div>
        <div class="desc">ช่องเซนเซอร์ 3.3 V บนบอร์ด</div>
        <div class="card bd-card">@@SVG:s7@@</div>
        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">3<small>/3</small></div><div class="t">เซนเซอร์</div></div>
      </div>

      <!-- Scene 8: sensors, A0 → A4 -->
      <div id="s8" class="clip scene" data-start="@@S:s8@@" data-duration="@@D:s8@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="circle-dot" style="color: var(--teal)"></i>ซ้ายสุด A0 → ขวาสุด A4</div>
        <div class="desc">มองหุ่นจากด้านบน ต่อให้ตรงลำดับ</div>
        <div class="card bd-card">@@SVG:s8@@</div>
        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">3<small>/3</small></div><div class="t">เซนเซอร์</div></div>
      </div>

      <!-- Scene 9: final check -->
      <div id="s9" class="clip scene" data-start="@@S:s9@@" data-duration="@@D:s9@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="circle-check" style="color: var(--ok)"></i>เช็กอีกรอบก่อนปิดงาน</div>
        <div class="desc">ต่อครบสามอย่างแล้ว</div>
        <div class="card chk-card">
          <div class="chk k1"><span class="bub" style="background:#e8461e"><i class="ic" data-i="zap"></i></span><div><div class="k">ไฟเลี้ยง</div><div class="v">แดง = บวก · ดำ = ลบ</div></div><i class="ic ok" data-i="circle-check"></i></div>
          <div class="chk k2"><span class="bub" style="background:#2563eb"><i class="ic" data-i="cog"></i></span><div><div class="k">มอเตอร์</div><div class="v">ซ้าย = <b>M1</b> · ขวา = <b>M2</b></div></div><i class="ic ok" data-i="circle-check"></i></div>
          <div class="chk k3"><span class="bub" style="background:#0f766e"><i class="ic" data-i="circle-dot"></i></span><div><div class="k">เซนเซอร์</div><div class="v">ซ้ายสุด <b>A0</b> → ขวาสุด <b>A4</b></div></div><i class="ic ok" data-i="circle-check"></i></div>
        </div>
        <div class="card stepcard"><div class="k">เช็ก</div><div class="n">3<small> ข้อ</small></div><div class="t">ก่อนปิดงาน</div></div>
      </div>

      <!-- Scene 10: outro + CTA -->
      <div id="s10" class="clip scene" data-start="@@S:s10@@" data-duration="@@D:s10@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="sparkles" style="color: var(--accent)"></i>ต่อสายครบแล้ว!</div>
        <div class="desc">ไฟ มอเตอร์ เซนเซอร์ พร้อมใช้งาน</div>
        <div class="card done-card"><img src="shared/illustrations/nkp-one/asm-done.png" alt=""></div>
        <div class="card next-card">
          <span class="bub"><i class="ic" data-i="monitor"></i></span>
          <div><div class="k">ตอนหน้า</div><div class="p">ลงโปรแกรมให้หุ่นยนต์</div></div>
        </div>
        <div class="card cta-card">
          <div class="k">สอบถามรายละเอียดเพิ่มเติม</div>
          <div class="p">ทักเพจ PrinceBot</div>
          <div class="u">princebotshop.com</div>
        </div>
        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- mascot: PB_1 (intro) → PB_2 (power) → PB_3 (motors) → PB_2 (sensors) → PB_1 (outro) -->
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
      const END = (sid) => START[sid] + DUR[sid] - 0.1;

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
      const frame = (id) => { head(id); step(id); rise(S(id, ".bd-card, .dir-card, .chk-card"), A(id, "card")); };
      // svg group appears
      const show = (id, q, at) => tl.from(S(id, q), { opacity: 0, scale: 0.88, transformOrigin: "50% 50%", duration: 0.38, ease: "back.out(1.8)" }, at);
      const fade = (id, q, at, y = 10) => tl.from(S(id, q), { opacity: 0, y, duration: 0.35, ease: "power3.out" }, at);
      const gone = (id, q, at) => tl.to(S(id, q), { opacity: 0, duration: 0.2 }, at);
      // draw a wire (paths with pathLength=1)
      const draw = (id, q, at, dur = 0.9) => tl.fromTo(S(id, q + " path"), { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0.001 }, { strokeDashoffset: 0, opacity: 1, duration: dur, ease: "power2.inOut" }, at);
      // pulse (scale) from "at" until "until"
      const beat = (id, q, at, until, k = 1.07, origin = "50% 50%") => {
        const n = Math.max(1, Math.floor((until - at) / 0.6));
        tl.to(S(id, q), { scale: k, transformOrigin: origin, duration: 0.3, yoyo: true, repeat: n * 2 - 1, ease: "sine.inOut" }, at);
      };
      // gentle float for a picture until the end of the scene
      const bob = (id, q, at) => tl.to(S(id, q), { y: -5, duration: 0.9, yoyo: true, repeat: Math.ceil((END(id) - at) / 0.9), ease: "sine.inOut" }, at);

      // ---------- Scene 1: cover ----------
      gsap.set("#s1 .st-hook", { opacity: 0 });
      tl.fromTo(S("s1", ".st-hook.h1"), { opacity: 0, scale: 0.6, rotation: -8 }, { opacity: 1, scale: 1, rotation: -4, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, A("s1", "hook1"));
      tl.to(S("s1", ".st-hook.h1"), { opacity: 0, duration: 0.2 }, A("s1", "hook2") - 0.05);
      tl.fromTo(S("s1", ".st-hook.h2"), { opacity: 0, scale: 0.5, rotation: -12 }, { opacity: 1, scale: 1, rotation: -5, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2.4)" }, A("s1", "hook2"));
      tl.to(S("s1", ".st-hook.h2"), { opacity: 0, duration: 0.3 }, A("s1", "title") - 0.2);
      tl.to(S("s1", ".hero-card"), { y: -6, duration: 0.8, yoyo: true, repeat: 20, ease: "sine.inOut" }, 0.5);
      tl.to(S("s1", ".cover"), { scale: 1.04, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", "title"));
      tl.to(S("s1", ".ep-badge"), { x: 10, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s1", "ep"));
      ["row1", "row2", "row3"].forEach((k, i) => {
        tl.to(S("s1", ".r" + (i + 1)), { scale: 1.08, transformOrigin: "20% 50%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", k));
      });
      tl.to(S("s1", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 15, ease: "sine.inOut" }, 0);

      // ---------- Scene 2: power ----------
      frame("s2");
      show("s2", ".bat", A("s2", "bat")); show("s2", ".brd", A("s2", "brd")); show("s2", ".sd", A("s2", "sd"));
      bob("s2", ".bat", A("s2", "bat") + 0.5); bob("s2", ".sd", A("s2", "sd") + 0.5); bob("s2", ".brd", A("s2", "brd") + 0.5);
      fade("s2", ".ring-in", A("s2", "ring_in")); fade("s2", ".pill-in", A("s2", "ring_in") + 0.1);
      beat("s2", ".ring-in", A("s2", "ring_in") + 0.5, A("s2", "ring_out"), 1.08);
      draw("s2", ".w-in-r", A("s2", "wire_in")); draw("s2", ".w-in-k", A("s2", "wire_in") + 0.15);
      gone("s2", ".pill-in", A("s2", "ring_out") - 0.05);
      fade("s2", ".ring-out", A("s2", "ring_out")); fade("s2", ".pill-out", A("s2", "ring_out") + 0.1);
      draw("s2", ".w-out-r", A("s2", "wire_out")); draw("s2", ".w-out-k", A("s2", "wire_out") + 0.15);
      gone("s2", ".pill-out", A("s2", "term") - 0.05);
      show("s2", ".term", A("s2", "term")); fade("s2", ".ring-pw", A("s2", "term") + 0.2); fade("s2", ".pill-pw", A("s2", "term") + 0.3);
      beat("s2", ".ring-pw", A("s2", "term") + 0.8, A("s2", "pol"), 1.1);
      show("s2", ".bp", A("s2", "pol")); show("s2", ".bm", A("s2", "tag_minus"));
      beat("s2", ".bp", A("s2", "pol") + 0.5, A("s2", "pair"), 1.15); beat("s2", ".bm", A("s2", "tag_minus") + 0.5, A("s2", "pair"), 1.15);
      fade("s2", ".pill-pair", A("s2", "pair"));
      fade("s2", ".pill-warn", A("s2", "warn"));
      beat("s2", ".pill-warn", A("s2", "warn") + 0.5, END("s2"), 1.06);
      beat("s2", ".bp, .bm", A("s2", "pair") + 0.5, END("s2"), 1.12);

      // ---------- Scene 3: step down ----------
      frame("s3");
      bob("s3", ".sdp", A("s3", "card") + 0.5);
      [["disp", ".it-disp"], ["btn", ".it-btn"], ["vr", ".it-vr"]].forEach(([k, q], i, arr) => {
        const at = A("s3", k);
        const next = i + 1 < arr.length ? A("s3", arr[i + 1][0]) : END("s3");
        fade("s3", q + " .rg", at); fade("s3", q + " .pl", at + 0.1);
        beat("s3", q + " .rg", at + 0.5, next, 1.08);
        if (i + 1 < arr.length) { gone("s3", q + " .pl", next - 0.05); tl.to(S("s3", q + " .rg"), { opacity: 0.45, duration: 0.3 }, next); }
      });

      // ---------- Scene 4: motors ----------
      frame("s4");
      ["m1a", "m1b", "m2a", "m2b"].forEach((k) => show("s4", "." + k, A("s4", k)));
      bob("s4", ".mot", A("s4", "m2b") + 0.6);
      show("s4", ".gb1", A("s4", "g1")); fade("s4", ".gl1", A("s4", "g1") + 0.1);
      show("s4", ".gb2", A("s4", "g2")); fade("s4", ".gl2", A("s4", "g2") + 0.1);
      draw("s4", ".stubs", A("s4", "stubs"), 0.6);
      tl.to(S("s4", ".stubs .c"), { strokeWidth: 12, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s4", "blk"));
      show("s4", ".inb", A("s4", "inblk")); draw("s4", ".inb-w", A("s4", "inblk") + 0.3, 0.8);
      show("s4", ".inr", A("s4", "inred")); draw("s4", ".inr-w", A("s4", "inred") + 0.3, 0.8);
      beat("s4", ".inb, .inr", A("s4", "inred") + 1.2, A("s4", "g1p"), 1.04);
      show("s4", ".tm1", A("s4", "g1p")); show("s4", ".tm2", A("s4", "g2p"));
      beat("s4", ".gb1", A("s4", "g1p"), A("s4", "w1"), 1.03);
      draw("s4", ".w-b1", A("s4", "w1")); draw("s4", ".w-r1", A("s4", "w1") + 0.15);
      beat("s4", ".gb2", A("s4", "g2p"), A("s4", "w2"), 1.03);
      draw("s4", ".w-r2", A("s4", "w2")); draw("s4", ".w-b2", A("s4", "w2") + 0.15);
      beat("s4", ".tm1, .tm2", A("s4", "w2") + 1.2, END("s4"), 1.06);

      // ---------- Scene 5: M1 / M2 ----------
      frame("s5");
      show("s5", ".bphoto", A("s5", "card") + 0.1);
      bob("s5", ".bphoto", A("s5", "card") + 0.7);
      fade("s5", ".it-m1 .rg", A("s5", "m1")); fade("s5", ".it-m1 .pl", A("s5", "m1") + 0.1);
      fade("s5", ".it-m2 .rg", A("s5", "m2")); fade("s5", ".it-m2 .pl", A("s5", "m2") + 0.1);
      beat("s5", ".it-m1 .rg", A("s5", "m1") + 0.5, A("s5", "m2"), 1.1);
      beat("s5", ".it-m2 .rg", A("s5", "m2") + 0.5, A("s5", "screw"), 1.1);
      gsap.set("#s5 .rb", { opacity: 0.3 });
      fade("s5", ".tip-screw", A("s5", "screw")); gone("s5", ".tip-screw", A("s5", "pull") - 0.05);
      fade("s5", ".tip-pull", A("s5", "pull")); gone("s5", ".tip-pull", A("s5", "ok") - 0.05);
      fade("s5", ".tip-ok", A("s5", "ok"));
      tl.to(S("s5", ".tip-screw .gear"), { rotation: 360, transformOrigin: "50% 50%", duration: 1.2, ease: "none" }, A("s5", "screw"));
      tl.to(S("s5", ".rb"), { opacity: 1, duration: 0.4 }, A("s5", "robot"));
      beat("s5", ".rb", A("s5", "robot") + 0.4, END("s5"), 1.03);
      show("s5", ".tg-m1", A("s5", "rm1")); show("s5", ".tg-m2", A("s5", "rm2"));
      beat("s5", ".tg-m1", A("s5", "rm1") + 0.5, A("s5", "rm2"), 1.18); beat("s5", ".tg-m2", A("s5", "rm2") + 0.5, END("s5"), 1.18);
      beat("s5", ".tip-ok", A("s5", "ok") + 0.5, A("s5", "robot"), 1.06);

      // ---------- Scene 6: direction ----------
      frame("s6");
      gsap.set("#s6 .dir-panel", { opacity: 0.35 }); gsap.set("#s6 .dir-fix", { opacity: 0.3 });
      tl.to(S("s6", ".pf"), { opacity: 1, duration: 0.3 }, A("s6", "fwd")); beat("s6", ".pf .led", A("s6", "fwd") + 0.3, A("s6", "back"), 1.25);
      tl.to(S("s6", ".pf"), { opacity: 0.55, duration: 0.3 }, A("s6", "back"));
      tl.to(S("s6", ".pb"), { opacity: 1, duration: 0.3 }, A("s6", "back")); beat("s6", ".pb .led", A("s6", "back") + 0.3, A("s6", "fixt"), 1.25);
      tl.to(S("s6", ".dir-panel"), { opacity: 1, duration: 0.3 }, A("s6", "fixt") - 0.1);
      tl.to(S("s6", ".dir-fix"), { opacity: 1, duration: 0.4 }, A("s6", "fixt")); gsap.set("#s6 .fx", { opacity: 0.35 });
      beat("s6", ".fix-title .ic", A("s6", "fixt") + 0.5, END("s6"), 1.15);
      [["f1", "f1"], ["f2", "f2"], ["f3", "f3"]].forEach(([c, k]) => {
        tl.to(S("s6", "." + c), { opacity: 1, duration: 0.4 }, A("s6", k));
      });
      beat("s6", ".f1", A("s6", "f1") + 0.5, A("s6", "f2"), 1.03, "0% 50%");
      beat("s6", ".f2", A("s6", "f2") + 0.5, A("s6", "f3"), 1.03, "0% 50%");
      beat("s6", ".f3", A("s6", "f3") + 0.5, END("s6"), 1.03, "0% 50%");

      // ---------- Scene 7: sensors ----------
      frame("s7");
      show("s7", ".bphoto", A("s7", "card") + 0.1); bob("s7", ".bphoto", A("s7", "card") + 0.7);
      show("s7", ".rbt", A("s7", "card") + 0.2);
      [0, 1, 2, 3, 4].forEach((i) => show("s7", ".sn" + i, A("s7", "sensors") + i * 0.18));
      fade("s7", ".pill-5", A("s7", "sensors"));
      beat("s7", ".sns", A("s7", "sensors") + 1.2, END("s7"), 1.05);
      fade("s7", ".pill-down", A("s7", "down")); fade("s7", ".dn-arrow", A("s7", "down"), -10);
      beat("s7", ".dn-arrow", A("s7", "down") + 0.4, END("s7"), 1.2);
      fade("s7", ".it-panel .rg", A("s7", "panel")); fade("s7", ".it-panel .pl", A("s7", "panel") + 0.1);
      beat("s7", ".it-panel .rg", A("s7", "panel") + 0.5, A("s7", "a09"), 1.06);
      gone("s7", ".it-panel .pl", A("s7", "a09") - 0.05);
      fade("s7", ".it-a09 .pl", A("s7", "a09"));
      gone("s7", ".it-a09 .pl", A("s7", "a04") - 0.05);
      fade("s7", ".it-a04 .pl", A("s7", "a04")); tl.from(S("s7", ".uc"), { opacity: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)", stagger: 0.12 }, A("s7", "a04"));
      beat("s7", ".uc", A("s7", "a04") + 1, END("s7"), 1.12);

      // ---------- Scene 8: A0 → A4 ----------
      frame("s8");
      show("s8", ".bphoto", A("s8", "card") + 0.1); bob("s8", ".bphoto", A("s8", "card") + 0.7);
      fade("s8", ".sr", A("s8", "row"), -14);
      ["a0", "a1", "a2", "a3", "a4"].forEach((k, i) => {
        const at = A("s8", k);
        tl.to(S("s8", ".sb" + i), { fill: ["#dc2626", "#d97706", "#16a34a", "#2563eb", "#7c3aed"][i], duration: 0.3 }, at);
        tl.fromTo(S("s8", ".sb" + i), { y: 0 }, { y: -8, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, at);
        show("s8", ".cc" + i, at + 0.05);
      });
      ["a0", "a2", "a4"].forEach((k, i) => fade("s8", ".cap" + i, A("s8", k) + 0.2));
      fade("s8", ".pill-order", A("s8", "order"));
      beat("s8", ".cc0, .cc1, .cc2, .cc3, .cc4", A("s8", "a4") + 1.2, A("s8", "swap"), 1.12);
      gone("s8", ".pill-order", A("s8", "swap") - 0.05);
      fade("s8", ".pill-swap", A("s8", "swap")); fade("s8", ".pill-wrong", A("s8", "wrong"));
      beat("s8", ".pill-swap, .pill-wrong", A("s8", "wrong") + 0.5, END("s8"), 1.05);
      beat("s8", ".cc0, .cc1, .cc2, .cc3, .cc4", A("s8", "swap"), END("s8"), 1.08);

      // ---------- Scene 9: check ----------
      head("s9"); step("s9"); rise(S("s9", ".chk-card"), A("s9", "card"));
      gsap.set("#s9 .chk", { opacity: 0.3 }); gsap.set("#s9 .ok", { opacity: 0 });
      ["k1", "k2", "k3"].forEach((c, i) => {
        const at = A("s9", ["r1", "r2", "r3"][i]);
        tl.to(S("s9", "." + c), { opacity: 1, duration: 0.4 }, at);
        tl.to(S("s9", "." + c + " .ok"), { opacity: 1, duration: 0.3 }, at + 0.5);
        tl.from(S("s9", "." + c + " .ok"), { scale: 0.3, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2.4)" }, at + 0.5);
        tl.to(S("s9", "." + c + " .bub"), { scale: 1.1, transformOrigin: "50% 50%", duration: 0.28, yoyo: true, repeat: 3, ease: "sine.inOut" }, at + 0.2);
      });
      beat("s9", ".ok", A("s9", "r3") + 1.5, END("s9"), 1.12);

      // ---------- Scene 10: outro ----------
      head("s10");
      rise(S("s10", ".done-card"), A("s10", "card"));
      tl.to(S("s10", ".done-card img"), { y: -8, duration: 0.7, yoyo: true, repeat: Math.ceil(DUR.s10 / 0.7), ease: "sine.inOut" }, A("s10", "card") + 0.5);
      rise(S("s10", ".next-card"), A("s10", "next"), 30);
      tl.to(S("s10", ".next-card .bub"), { rotation: 14, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut", transformOrigin: "50% 50%" }, A("s10", "next") + 0.5);
      rise(S("s10", ".cta-card"), A("s10", "cta"), 30);
      tl.to(S("s10", ".cta-card .u"), { scale: 1.08, transformOrigin: "50% 50%", duration: 0.28, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s10", "url"));
      tl.to(S("s10", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 11, ease: "sine.inOut" }, START.s10);

      // ---------- mascot swap ----------
      gsap.set("#pb2, #pb3", { opacity: 0 });
      const swap = (from, to, at) => {
        tl.to(from, { opacity: 0, duration: 0.18 }, at);
        tl.to(to, { opacity: 1, duration: 0.18 }, at);
      };
      swap("#pb1", "#pb2", START.s2 - 0.05);
      swap("#pb2", "#pb3", START.s4 - 0.05);
      swap("#pb3", "#pb2", START.s7 - 0.05);
      swap("#pb2", "#pb1", START.s10 - 0.05);

      // ===== talking motion, driven by the seek time (QUIET = pauses between voice lines) =====
      @@QUIET@@
      const CUTS = Object.keys(START).map((k) => START[k]).filter((t) => t > 0);
      const pbw = document.getElementById("pbw");
      const shadow = document.getElementById("pbshadow");
      const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
      const shiftAt = (t) => 150 * (1 - ease((t - (START.s2 - 0.1)) / 0.5) + ease((t - (START.s10 - 0.1)) / 0.5));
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
