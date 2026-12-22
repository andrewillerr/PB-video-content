<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=1080, height=1920">
    <title>หุ่นยนต์ สพฐ. ระดับกลาง ตอนที่ 1 — ชาร์จแบตและรู้จักบอร์ด NKP_ONE</title>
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


      /* ---------- Scene 1: cover (hook + title) ---------- */
      .cover { font-size: 70px; }
      .hero-card { left: 125px; top: 520px; width: 760px; height: 300px; display: flex; align-items: center; justify-content: center; gap: 22px; padding: 0 22px; }
      .hero-card .hb { display: block; height: 196px; width: auto; }
      .hero-card .hd { display: block; height: 228px; width: auto; }
      .plus { width: 62px; height: 62px; border-radius: 50%; background: var(--yellow); border: 4px solid var(--ink); display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-weight: 700; font-size: 40px; line-height: 1; flex: none; }
      .st-hook { left: 165px; top: 742px; z-index: 6; }
      .st-hook.red { --fill: #fecaca; border-color: #b91c1c; color: #7f1d1d; transform-origin: 50% 50%; }
      .topics { left: 125px; top: 852px; width: 760px; height: 204px; padding: 20px 34px; display: flex; flex-direction: column; justify-content: center; gap: 16px; }
      .tp { display: flex; align-items: center; gap: 18px; font-family: var(--sans); font-weight: 700; font-size: 38px; line-height: 1.2; white-space: nowrap; }
      .tp .bub { width: 58px; height: 58px; }
      .tp .tn { font-family: var(--mono); font-size: 28px; color: var(--soft); }
      .ep-badge { position: absolute; left: 90px; top: 196px; width: 300px; text-align: left; font-family: var(--hand); font-weight: 700; font-size: 34px; color: var(--soft); white-space: nowrap; }

      /* ---------- Scene 2: battery ---------- */
      .bat-card { left: 125px; top: 505px; width: 760px; height: 392px; padding: 10px 20px; }
      .bat-card svg { width: 720px; height: 372px; display: block; }
      .warn-card { left: 125px; top: 925px; width: 760px; height: 172px; display: flex; align-items: center; gap: 22px; padding: 0 28px; --fill: #fff7ed; border-color: #b45309; }
      .warn-card .ic { width: 78px; height: 78px; color: #dc2626; }
      .warn-card .wt { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
      .warn-card .w1 { font-family: var(--sans); font-weight: 700; font-size: 32px; line-height: 1.22; color: var(--ink); }
      .warn-card .w2 { font-family: var(--hand); font-weight: 700; font-size: 29px; line-height: 1.3; color: var(--soft); }
      .v74 { display: inline-block; padding: 0 12px; border-radius: 10px; background: var(--yellow); border: 3px solid var(--ink); font-family: var(--mono); font-weight: 700; font-size: 29px; }
      .nox { display: inline-flex; align-items: center; gap: 6px; color: #b91c1c; }
      .nox .ic { width: 32px; height: 32px; color: #b91c1c; }

      /* ---------- Scene 3: charging ---------- */
      .chg-card { left: 125px; top: 505px; width: 760px; height: 548px; padding: 18px 30px; display: flex; flex-direction: column; gap: 12px; }
      .chg-top { height: 200px; display: flex; align-items: center; justify-content: center; gap: 14px; flex: none; }
      .chg-top .cb { display: block; height: 150px; width: auto; }
      .chg-top .cc { display: block; height: 200px; width: auto; }
      .chg-arrow { width: 90px; height: 50px; flex: none; }
      .chg-steps { display: flex; flex-direction: column; gap: 8px; }
      .cs { display: flex; align-items: center; gap: 16px; height: 68px; padding: 0 12px; border: 3px solid var(--ink); border-radius: 18px; background: #f8fafc; font-family: var(--sans); font-weight: 700; font-size: 28px; letter-spacing: -0.3px; white-space: nowrap; }
      .cs .cn { width: 42px; height: 42px; border-radius: 50%; background: var(--navy); color: #fff; display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-size: 28px; flex: none; }
      .cs .leds { margin-left: auto; display: flex; gap: 8px; }
      .cs .leds i { width: 22px; height: 22px; border-radius: 50%; background: #22c55e; border: 3px solid var(--ink); display: block; }

      /* ---------- Scenes 4-5: board ---------- */
      .bd-card { left: 125px; top: 505px; width: 760px; height: 576px; padding: 14px 20px; }
      .bd-card svg { width: 720px; height: 548px; display: block; }
      .rg { transform-box: fill-box; }
      .pill { font-family: var(--sans); font-weight: 700; font-size: 30px; fill: #fff; }

      /* ---------- Scene 6: summary ---------- */
      .sum-card { left: 125px; top: 515px; width: 760px; height: 270px; padding: 24px 36px; display: flex; flex-direction: column; justify-content: center; gap: 22px; }
      .sum-row { display: flex; align-items: center; gap: 18px; font-family: var(--sans); font-weight: 700; font-size: 38px; line-height: 1.2; color: var(--ink); white-space: nowrap; }
      .sum-row .ic { width: 44px; height: 44px; color: var(--ok); }
      .next-card { left: 125px; top: 830px; width: 760px; height: 210px; padding: 14px 36px; display: flex; align-items: center; gap: 24px; }
      .next-card .bub { width: 84px; height: 84px; background: var(--accent); }
      .next-card .bub .ic { width: 46px; height: 46px; }
      .next-card .k { font-family: var(--hand); font-weight: 700; font-size: 30px; color: var(--soft); }
      .next-card .p { font-family: var(--sans); font-weight: 700; font-size: 44px; line-height: 1.2; white-space: nowrap; }
      .next-card .s { font-family: var(--hand); font-weight: 700; font-size: 28px; color: var(--soft); white-space: nowrap; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-fps="60" data-start="0" data-duration="@@TOTAL@@" data-width="1080" data-height="1920">
      <div id="bg" class="clip" data-start="0" data-duration="@@TOTAL@@" data-track-index="0"></div>

      <!-- Scene 1: cover — complete at t = 0 -->
      <div id="s1" class="clip scene" data-start="@@S:s1@@" data-duration="@@D:s1@@" data-track-index="2">
        <div class="ep-badge">ตอนที่ 1 จาก 14</div>
        <h1 class="cover">หุ่นยนต์ สพฐ.<br><em>ระดับกลาง</em></h1>

        <div class="card hero-card">
          <img class="hb" src="shared/illustrations/nkp-one/battery.png" alt="">
          <div class="plus">+</div>
          <img class="hd" src="shared/illustrations/nkp-one/board.png" alt="">
        </div>
        <div class="sticker st-hook h2"><i class="ic" data-i="circle-x" style="color:#b91c1c"></i>ชาร์จไม่เข้า!</div>
        <div class="sticker st-hook red h3"><i class="ic" data-i="triangle-alert" style="color:#b91c1c"></i>เสียทั้งก้อน!</div>

        <div class="card topics">
          <div class="tp r1"><span class="bub" style="background:#e8461e"><i class="ic" data-i="battery-charging"></i></span><span>ชาร์จแบตให้ปลอดภัย</span></div>
          <div class="tp r2"><span class="bub" style="background:#2563eb"><i class="ic" data-i="cpu"></i></span><span>รู้จักบอร์ด NKP_ONE</span></div>
        </div>

        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- Scene 2: battery heads + warning -->
      <div id="s2" class="clip scene" data-start="@@S:s2@@" data-duration="@@D:s2@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="battery" style="color: var(--accent)"></i>แบตเตอรี่ Lipo</div>
        <div class="desc">มีสองหัว ใช้งานคนละแบบ</div>

        <div class="card bat-card">
          <svg viewBox="0 0 720 372" xmlns="http://www.w3.org/2000/svg">
            <image href="shared/illustrations/nkp-one/battery.png" x="252" y="44" width="449" height="304"/>
            <g class="bt bt-red">
              <path d="M258 330 L270 330" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>
              <rect x="8" y="306" width="250" height="48" rx="24" fill="#dc2626" stroke="#fff" stroke-width="3"/>
              <text x="133" y="340" text-anchor="middle" class="pill">หัวสีแดง = ใช้งาน</text>
            </g>
            <g class="bt bt-white">
              <path d="M252 201 L266 201" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
              <rect x="8" y="177" width="244" height="48" rx="24" fill="#475569" stroke="#fff" stroke-width="3"/>
              <text x="130" y="211" text-anchor="middle" class="pill">หัวสีขาว = ชาร์จ</text>
            </g>
          </svg>
        </div>

        <div class="card warn-card">
          <i class="ic" data-i="triangle-alert"></i>
          <div class="wt">
            <div class="w1">ห้ามใช้แบตจนแรงดันต่ำกว่าที่ฉลากระบุ</div>
            <div class="w2">เช่น <span class="v74">7.4 V</span> ถ้าใช้จนหมด <span class="nox"><i class="ic" data-i="circle-x"></i>ชาร์จไม่ได้อีก</span></div>
          </div>
        </div>

        <div class="card stepcard"><div class="k">ตอนที่</div><div class="n">1<small>/14</small></div><div class="t">ชาร์จแบต</div></div>
      </div>

      <!-- Scene 3: charging steps -->
      <div id="s3" class="clip scene" data-start="@@S:s3@@" data-duration="@@D:s3@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="plug" style="color: var(--accent)"></i>ชาร์จแบต 4 ข้อ</div>
        <div class="desc">ทำตามลำดับ ปลอดภัยแน่นอน</div>

        <div class="card chg-card">
          <div class="chg-top">
            <img class="cb" src="shared/illustrations/nkp-one/battery.png" alt="">
            <svg class="chg-arrow" viewBox="0 0 90 50"><path d="M6 25 H76 M58 8 L78 25 L58 42" fill="none" stroke="#e8461e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <img class="cc" src="shared/illustrations/nkp-one/charger.png" alt="">
          </div>
          <div class="chg-steps">
            <div class="cs c1"><span class="cn">1</span><span>เสียบสายแบตเข้าเครื่องชาร์จ (หัวขาว)</span></div>
            <div class="cs c2"><span class="cn">2</span><span>เสียบสายเครื่องชาร์จ</span></div>
            <div class="cs c3"><span class="cn">3</span><span>รอจนไฟขึ้นสีเขียวทั้งหมด</span><span class="leds"><i></i><i></i><i></i></span></div>
            <div class="cs c4"><span class="cn">4</span><span>นานไป? ถอดแล้วเสียบใหม่</span></div>
          </div>
        </div>

        <div class="card stepcard"><div class="k">ตอนที่</div><div class="n">1<small>/14</small></div><div class="t">ชาร์จแบต</div></div>
      </div>

      <!-- Scene 4: board, first half -->
      <div id="s4" class="clip scene" data-start="@@S:s4@@" data-duration="@@D:s4@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="cpu" style="color: var(--blue)"></i>รู้จักบอร์ด NKP_ONE</div>
        <div class="desc">สมองของหุ่นยนต์</div>
        <div class="card bd-card">
          @@BOARD_A@@
        </div>
        <div class="card stepcard"><div class="k">ตอนที่</div><div class="n">1<small>/14</small></div><div class="t">รู้จักบอร์ด</div></div>
      </div>

      <!-- Scene 5: board, second half -->
      <div id="s5" class="clip scene" data-start="@@S:s5@@" data-duration="@@D:s5@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="cpu" style="color: var(--blue)"></i>รู้จักบอร์ด NKP_ONE</div>
        <div class="desc">ปุ่ม ไฟ และช่องต่อสาย</div>
        <div class="card bd-card">
          @@BOARD_B@@
        </div>
        <div class="card stepcard"><div class="k">ตอนที่</div><div class="n">1<small>/14</small></div><div class="t">รู้จักบอร์ด</div></div>
      </div>

      <!-- Scene 6: summary + next episode -->
      <div id="s6" class="clip scene" data-start="@@S:s6@@" data-duration="@@D:s6@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="sparkles" style="color: var(--accent)"></i>สรุปตอนที่ 1</div>
        <div class="desc">พร้อมแล้วสำหรับตอนต่อไป</div>
        <div class="card sum-card">
          <div class="sum-row b1"><i class="ic" data-i="circle-check"></i><span>ชาร์จแบตให้ถูกวิธี</span></div>
          <div class="sum-row b2"><i class="ic" data-i="circle-check"></i><span>รู้จักบอร์ด NKP_ONE ครบทุกช่อง</span></div>
        </div>
        <div class="card next-card">
          <span class="bub"><i class="ic" data-i="wrench"></i></span>
          <div><div class="k">ตอนหน้า</div><div class="p">ประกอบตัวหุ่น 10 ขั้น</div><div class="s">มอเตอร์ · โครง · บอร์ด · เซนเซอร์ · ล้อ</div></div>
        </div>
        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- mascot: PB_1 (intro) → PB_2 (battery) → PB_3 (board) → PB_1 (outro) -->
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
      document.querySelectorAll(".scene").forEach((el) => { START[el.id] = parseFloat(el.dataset.start); });
      const DUR = {};
      document.querySelectorAll(".scene").forEach((el) => { DUR[el.id] = parseFloat(el.dataset.duration); });
      const TOTAL = parseFloat(document.getElementById("root").dataset.duration);
      const A = (sid, key) => START[sid] + CUE[sid][key];

      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;

      const S = (id, q) => q.split(",").map((x) => `#${id} ${x.trim()}`).join(", ");
      const pop = (q, at, extra = {}) => tl.from(q, { scale: 0.72, opacity: 0, duration: 0.4, ease: "back.out(1.8)", ...extra }, at);
      const rise = (q, at, y = 32) => tl.from(q, { y, opacity: 0, duration: 0.45, ease: "power3.out" }, at);
      const head = (id) => {
        tl.from(S(id, ".ribbon"), { y: -24, opacity: 0, duration: 0.4, ease: "back.out(1.6)" }, A(id, "head"));
        tl.from(S(id, ".desc"), { y: 18, opacity: 0, duration: 0.35, ease: "power2.out" }, A(id, "head") + 0.14);
      };
      const step = (id) => rise(S(id, ".stepcard"), A(id, "step"), 36);
      // keep an element gently pulsing from "at" until "until" (no dead screen time)
      const beat = (q, at, until, extra = {}) => {
        const n = Math.max(1, Math.floor((until - at) / 0.6));
        tl.to(q, { scale: 1.06, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: n * 2 - 1, ease: "sine.inOut", ...extra }, at);
      };

      // ---------- Scene 1: cover (complete at t = 0; only emphasis motion) ----------
      gsap.set("#s1 .st-hook", { opacity: 0 });
      tl.to(S("s1", ".hb"), { y: -8, duration: 0.28, yoyo: true, repeat: 1, ease: "power2.out" }, A("s1", "hook1"));
      tl.fromTo(S("s1", ".st-hook.h2"), { opacity: 0, scale: 0.6, rotation: -8 }, { opacity: 1, scale: 1, rotation: -4, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, A("s1", "hook2"));
      tl.to(S("s1", ".st-hook.h2"), { opacity: 0, duration: 0.2 }, A("s1", "hook3") - 0.05);
      tl.fromTo(S("s1", ".st-hook.h3"), { opacity: 0, scale: 0.5, rotation: -12 }, { opacity: 1, scale: 1, rotation: -5, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2.4)" }, A("s1", "hook3"));
      tl.to(S("s1", ".st-hook.h3"), { opacity: 0, duration: 0.3 }, A("s1", "title") - 0.2);
      tl.to(S("s1", ".cover"), { scale: 1.04, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", "title"));
      tl.to(S("s1", ".ep-badge"), { x: 10, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s1", "ep"));
      tl.to(S("s1", ".r1"), { scale: 1.08, transformOrigin: "20% 50%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", "row1"));
      tl.to(S("s1", ".r2"), { scale: 1.08, transformOrigin: "20% 50%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s1", "row2"));
      tl.to(S("s1", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 7, ease: "sine.inOut" }, 0);

      // ---------- Scene 2: battery ----------
      head("s2"); step("s2");
      rise(S("s2", ".bat-card"), A("s2", "card"));
      tl.to(S("s2", ".bat-card image"), { y: -6, duration: 0.9, yoyo: true, repeat: 15, ease: "sine.inOut" }, A("s2", "card") + 0.5);
      tl.from(S("s2", ".bt-red"), { opacity: 0, x: -20, duration: 0.35, ease: "power3.out" }, A("s2", "red"));
      tl.from(S("s2", ".bt-white"), { opacity: 0, x: -20, duration: 0.35, ease: "power3.out" }, A("s2", "white"));
      rise(S("s2", ".warn-card"), A("s2", "warn"), 30);
      tl.to(S("s2", ".warn-card .ic"), { scale: 1.14, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s2", "warn") + 0.5);
      tl.to(S("s2", ".v74"), { scale: 1.2, transformOrigin: "50% 50%", duration: 0.28, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s2", "v74"));
      tl.to(S("s2", ".nox"), { scale: 1.12, transformOrigin: "0% 50%", duration: 0.28, yoyo: true, repeat: 7, ease: "sine.inOut" }, A("s2", "nocharge"));

      // ---------- Scene 3: charging ----------
      head("s3"); step("s3");
      rise(S("s3", ".chg-card"), A("s3", "card"));
      tl.to(S("s3", ".chg-arrow"), { x: 12, duration: 0.35, yoyo: true, repeat: 11, ease: "sine.inOut" }, A("s3", "card") + 0.5);
      ["s1", "s2", "s3", "s4"].forEach((k, i) => {
        tl.fromTo(S("s3", ".c" + (i + 1)), { opacity: 0.3 }, { opacity: 1, duration: 0.4, ease: "power3.out" }, A("s3", k));
        tl.to(S("s3", ".c" + (i + 1)), { scale: 1.04, transformOrigin: "0% 50%", duration: 0.28, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s3", k) + 0.45);
      });
      tl.from(S("s3", ".leds i"), { scale: 0, duration: 0.25, ease: "back.out(2.6)", stagger: 0.15 }, A("s3", "s3") + 0.7);
      tl.to(S("s3", ".leds i"), { scale: 1.3, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut", stagger: 0.1 }, A("s3", "s3") + 1.6);
      beat(S("s3", ".c4"), A("s3", "s4") + 1.3, DUR.s3 - 0.1);

      // ---------- Scenes 4-5: board labels (one label at a time, ring stays) ----------
      const boardScene = (id, keys) => {
        head(id); step(id);
        rise(S(id, ".bd-card"), A(id, "card"));
        keys.forEach((k, i) => {
          const at = A(id, k);
          const next = i + 1 < keys.length ? A(id, keys[i + 1]) : START[id] + DUR[id] - 0.2;
          tl.from(S(id, ".it-" + k + " .rg"), { opacity: 0, scale: 0.88, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)" }, at);
          tl.from(S(id, ".it-" + k + " .pl"), { opacity: 0, y: 10, duration: 0.35, ease: "power3.out" }, at + 0.08);
          tl.to(S(id, ".it-" + k + " .rg"), { scale: 1.1, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: Math.max(1, Math.floor((next - at - 0.6) / 0.3) - 1), ease: "sine.inOut" }, at + 0.5);
          if (i + 1 < keys.length) {
            tl.to(S(id, ".it-" + k + " .pl"), { opacity: 0, duration: 0.2 }, next - 0.05);
            tl.to(S(id, ".it-" + k + " .rg"), { opacity: 0.4, duration: 0.3 }, next);
          }
        });
      };
      boardScene("s4", @@ITEMS_A@@);
      boardScene("s5", @@ITEMS_B@@);

      // ---------- Scene 6: summary ----------
      head("s6");
      rise(S("s6", ".b1"), A("s6", "row1"), 24);
      rise(S("s6", ".b2"), A("s6", "row2"), 24);
      tl.to(S("s6", ".sum-row .ic"), { scale: 1.2, transformOrigin: "50% 50%", duration: 0.28, yoyo: true, repeat: 3, ease: "sine.inOut", stagger: 0.3 }, A("s6", "row2") + 0.6);
      rise(S("s6", ".next-card"), A("s6", "next"), 30);
      tl.to(S("s6", ".next-card .bub"), { rotation: 14, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut", transformOrigin: "50% 50%" }, A("s6", "next") + 0.5);
      tl.to(S("s6", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 5, ease: "sine.inOut" }, START.s6);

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
