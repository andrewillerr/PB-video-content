<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=1080, height=1920">
    <title>คู่มือบอร์ด PuppyBot6 กับ KBIDE — 6 ขั้นตอนตั้งแต่รู้จักบอร์ดถึงลงสนาม</title>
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
      .hero-card {
        left: 125px; top: 520px; width: 760px; height: 310px;
        display: flex; align-items: center; justify-content: center; gap: 14px; padding: 0 22px;
      }
      .hero-card img { display: block; height: 250px; width: auto; }
      .hero-arrow { width: 70px; height: 44px; flex: none; }
      .road-card { left: 125px; top: 862px; width: 760px; height: 182px; }
      .road { position: absolute; left: 32px; right: 32px; top: 34px; display: flex; justify-content: space-between; }
      .road-line { position: absolute; left: 92px; right: 92px; top: 62px; height: 6px; background: var(--ink); border-radius: 3px; opacity: 0.25; }
      .rm { position: relative; width: 112px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
      .rm .rdot {
        width: 58px; height: 58px; border-radius: 50%; background: var(--yellow); border: 4px solid var(--ink);
        display: flex; align-items: center; justify-content: center;
        font-family: var(--mono); font-weight: 700; font-size: 28px; color: var(--ink);
      }
      .rm .lb { font-family: var(--sans); font-weight: 700; font-size: 28px; line-height: 1.2; white-space: nowrap; color: var(--ink); }

      /* ---------- Scene 2: board ---------- */
      .board-card { left: 125px; top: 515px; width: 760px; height: 250px; display: flex; align-items: center; gap: 28px; padding: 0 28px; }
      .board-card img { display: block; height: 196px; width: auto; flex: none; }
      .board-card .t1 { font-family: var(--sans); font-weight: 700; font-size: 42px; line-height: 1.2; color: var(--ink); }
      .board-card .t2 { margin-top: 8px; font-family: var(--hand); font-weight: 700; font-size: 28px; line-height: 1.4; color: var(--soft); text-wrap: pretty; }
      .chips6 { position: absolute; left: 125px; top: 794px; width: 760px; display: grid; grid-template-columns: 370px 370px; gap: 14px 20px; }
      .chip6 { position: relative; display: flex; align-items: center; gap: 14px; height: 84px; padding: 0 16px; border-radius: 22px; }
      .bub { width: 54px; height: 54px; border-radius: 50%; flex: none; display: flex; align-items: center; justify-content: center; color: #fff; border: 3px solid var(--ink); }
      .bub .ic { width: 30px; height: 30px; }
      .chip6 .tx { display: flex; flex-direction: column; min-width: 0; }
      .chip6 .a { font-family: var(--sans); font-weight: 700; font-size: 30px; line-height: 1.2; white-space: nowrap; }
      .chip6 .b { font-family: var(--hand); font-weight: 700; font-size: 28px; line-height: 1.25; color: var(--soft); white-space: nowrap; }

      /* ---------- Scene 3: wiring ---------- */
      .wire-card { left: 125px; top: 505px; width: 760px; height: 590px; padding: 14px 20px; display: flex; flex-direction: column; align-items: center; gap: 12px; }
      .wire-stage { position: relative; width: 720px; height: 440px; flex: none; }
      .wire-stage svg { position: absolute; left: 0; top: 0; width: 720px; height: 440px; display: block; }
      .pill { font-family: var(--sans); font-weight: 700; font-size: 30px; fill: #fff; }
      .dir { font-family: var(--sans); font-weight: 700; font-size: 32px; fill: #1d2433; }
      .dl { font-family: var(--mono); font-weight: 700; font-size: 19px; fill: #fff; }
      .legend { display: flex; gap: 12px; justify-content: center; }
      .lg { display: flex; align-items: center; gap: 10px; width: 226px; padding: 8px 12px; border: 3px solid var(--ink); border-radius: 16px; background: #f8fafc; font-family: var(--sans); font-weight: 700; font-size: 28px; line-height: 1.15; white-space: nowrap; }
      .lg i { width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--ink); display: block; flex: none; }

      /* ---------- Scene 4: KBIDE ---------- */
      .ide-card { left: 125px; top: 515px; width: 760px; height: 340px; padding: 14px 20px; }
      .ide-card svg { width: 720px; height: 300px; display: block; }
      .ide-t { font-family: var(--sans); font-weight: 700; font-size: 28px; fill: #fff; }
      .ide-m { font-family: var(--mono); font-weight: 700; font-size: 19px; fill: #fff; }
      .ide-n { font-family: var(--hand); font-weight: 700; font-size: 28px; fill: #166534; }
      .abcd { position: absolute; left: 125px; top: 880px; width: 760px; display: grid; grid-template-columns: 370px 370px; gap: 14px 20px; }
      .ab { position: relative; display: flex; align-items: center; gap: 12px; height: 80px; padding: 0 14px; border-radius: 22px; font-family: var(--sans); font-weight: 700; font-size: 28px; white-space: nowrap; }
      .ab .l { width: 46px; height: 46px; border-radius: 50%; background: var(--blue); color: #fff; display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-weight: 700; font-size: 26px; flex: none; }

      /* ---------- Scene 5: upload ---------- */
      .steps { position: absolute; left: 125px; top: 515px; width: 760px; display: flex; flex-direction: column; gap: 14px; }
      .step-row { position: relative; display: flex; align-items: center; gap: 16px; height: 86px; padding: 0 22px; border-radius: 24px; }
      .step-row .ico { width: 44px; height: 44px; color: var(--blue); }
      .step-row .tt { flex: 1; font-family: var(--sans); font-weight: 700; font-size: 34px; line-height: 1.2; white-space: nowrap; }
      .stat { position: relative; width: 46px; height: 46px; border-radius: 50%; border: 4px solid #94a3b8; background: #fff; flex: none; display: flex; align-items: center; justify-content: center; color: #fff; }
      .stat .ic { width: 28px; height: 28px; opacity: 0; }

      /* ---------- Scene 6: tests ---------- */
      .tests { position: absolute; left: 125px; top: 515px; width: 760px; display: flex; flex-direction: column; gap: 12px; }
      .test-row { position: relative; display: flex; align-items: center; gap: 18px; height: 92px; padding: 0 22px; border-radius: 24px; }
      .dotb { width: 60px; height: 60px; border-radius: 50%; border: 3px solid var(--ink); display: flex; align-items: center; justify-content: center; color: #fff; flex: none; }
      .dotb .ic { width: 32px; height: 32px; }
      .test-row .tx { display: flex; flex-direction: column; min-width: 0; }
      .test-row .a { font-family: var(--sans); font-weight: 700; font-size: 32px; line-height: 1.2; white-space: nowrap; }
      .test-row .b { font-family: var(--hand); font-weight: 700; font-size: 28px; line-height: 1.25; color: var(--soft); white-space: nowrap; }

      /* ---------- Scene 7: field ---------- */
      .field-card { left: 125px; top: 515px; width: 760px; height: 384px; padding: 14px 20px; }
      .field-card svg { width: 720px; height: 348px; display: block; }
      .fl { font-family: var(--mono); font-weight: 700; font-size: 28px; fill: #1d2433; }
      .fl2 { font-family: var(--sans); font-weight: 700; font-size: 28px; fill: #1d2433; }
      .fl3 { font-family: var(--mono); font-weight: 700; font-size: 28px; fill: #fff; }
      .field-chips { position: absolute; left: 105px; width: 800px; top: 924px; display: flex; justify-content: center; gap: 14px; }
      .field-chips .sticker { position: relative; font-size: 28px; padding: 10px 20px; }
      .fn-row { position: absolute; left: 125px; width: 760px; top: 1010px; display: flex; justify-content: center; }
      .fn-block {
        display: inline-flex; align-items: center; gap: 14px; padding: 12px 28px;
        border: 4px solid var(--ink); border-radius: 18px; background: #8b5cf6; color: #fff;
        font-family: var(--sans); font-weight: 700; font-size: 32px; line-height: 1.2; white-space: nowrap;
        box-shadow: 8px 8px 0 rgba(29, 36, 51, 0.18);
      }
      .fn-block .ic { width: 38px; height: 38px; }
      .fn-block b { font-family: var(--mono); font-weight: 700; font-size: 28px; background: #fff; color: var(--ink); padding: 2px 12px; border-radius: 10px; }

      /* ---------- Scene 8: summary ---------- */
      .sum-card { left: 125px; top: 515px; width: 760px; height: 330px; padding: 24px 36px; display: flex; flex-direction: column; justify-content: center; gap: 20px; }
      .sum-row { display: flex; align-items: center; gap: 18px; font-family: var(--sans); font-weight: 700; font-size: 38px; line-height: 1.2; color: var(--ink); white-space: nowrap; }
      .sum-row .ic { width: 44px; height: 44px; color: var(--ok); }
      .sum-row.hi .ic { color: var(--accent); }
      .cta-card { left: 125px; top: 880px; width: 760px; height: 204px; padding: 14px 36px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 4px; text-align: center; }
      .cta-card .k { font-family: var(--hand); font-weight: 700; font-size: 28px; line-height: 1.3; color: var(--soft); }
      .cta-card .p { font-family: var(--sans); font-weight: 700; font-size: 36px; line-height: 1.25; }
      .cta-card .u { font-family: var(--mono); font-weight: 700; font-size: 42px; line-height: 1.25; color: var(--accent); }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-fps="60" data-start="0" data-duration="@@TOTAL@@" data-width="1080" data-height="1920">
      <div id="bg" class="clip" data-start="0" data-duration="@@TOTAL@@" data-track-index="0"></div>

      <!-- Scene 1: cover — complete at t = 0 -->
      <div id="s1" class="clip scene" data-start="@@S:s1@@" data-duration="@@D:s1@@" data-track-index="2">
        <h1 class="cover">คู่มือใช้งานบอร์ด<br><em>PuppyBot6</em> กับ KBIDE</h1>

        <div class="card hero-card">
          <img class="hero-board" src="shared/illustrations/puppybot6-board.png" alt="">
          <svg class="hero-arrow" viewBox="0 0 70 44"><path d="M8 22 H62 M20 8 L6 22 L20 36 M50 8 L64 22 L50 36" fill="none" stroke="#e8461e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <img class="hero-robot" src="shared/illustrations/puppybot6-robot.png" alt="">
        </div>

        <div class="card road-card">
          <div class="road-line"></div>
          <div class="road">
            <div class="rm"><div class="rdot">1</div><div class="lb">บอร์ด</div></div>
            <div class="rm"><div class="rdot">2</div><div class="lb">ต่อสาย</div></div>
            <div class="rm"><div class="rdot">3</div><div class="lb">KBIDE</div></div>
            <div class="rm"><div class="rdot">4</div><div class="lb">อัปโหลด</div></div>
            <div class="rm"><div class="rdot">5</div><div class="lb">ทดสอบ</div></div>
            <div class="rm"><div class="rdot">6</div><div class="lb">ลงสนาม</div></div>
          </div>
        </div>

        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- Scene 2: รู้จักบอร์ด -->
      <div id="s2" class="clip scene" data-start="@@S:s2@@" data-duration="@@D:s2@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="cpu" style="color: var(--blue)"></i>รู้จักบอร์ด PuppyBot6</div>
        <div class="desc">สมองของหุ่นยนต์ มีช่องต่อให้ครบ</div>

        <div class="card board-card">
          <img src="shared/illustrations/puppybot6-board.png" alt="">
          <div>
            <div class="t1">สมองของหุ่นยนต์</div>
            <div class="t2">รับคำสั่งจากโปรแกรม<br>แล้วควบคุมมอเตอร์และเซนเซอร์</div>
          </div>
        </div>

        <div class="chips6">
          <div class="card chip6 c1"><span class="bub" style="background:#2563eb"><i class="ic" data-i="settings"></i></span><span class="tx"><span class="a">มอเตอร์ 6 ช่อง</span><span class="b">ขับล้อให้หมุน</span></span></div>
          <div class="card chip6 c2"><span class="bub" style="background:#7c3aed"><i class="ic" data-i="repeat"></i></span><span class="tx"><span class="a">เซอร์โว 6 ช่อง</span><span class="b">หมุนตามองศา</span></span></div>
          <div class="card chip6 c3"><span class="bub" style="background:#dc2626"><i class="ic" data-i="activity"></i></span><span class="tx"><span class="a">เซนเซอร์ 16 ช่อง</span><span class="b">ช่อง A0 ถึง A15</span></span></div>
          <div class="card chip6 c4"><span class="bub" style="background:#b45309"><i class="ic" data-i="rotate-cw"></i></span><span class="tx"><span class="a">Encoder 2 ช่อง</span><span class="b">นับรอบล้อ</span></span></div>
          <div class="card chip6 c5"><span class="bub" style="background:#0f766e"><i class="ic" data-i="monitor"></i></span><span class="tx"><span class="a">จอ TFT 1.8 นิ้ว</span><span class="b">โชว์ค่าต่าง ๆ</span></span></div>
          <div class="card chip6 c6"><span class="bub" style="background:#e8461e"><i class="ic" data-i="zap"></i></span><span class="tx"><span class="a">ไฟเลี้ยง 6–12V</span><span class="b">จ่ายไฟให้บอร์ด</span></span></div>
        </div>

        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">1<small>/6</small></div><div class="t">รู้จักบอร์ด</div></div>
      </div>

      <!-- Scene 3a: ต่อสายตามสี (บอร์ดจริง) -->
      <div id="s3" class="clip scene" data-start="@@S:s3@@" data-duration="@@D:s3@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="plug" style="color: var(--accent)"></i>ต่อสายตามสี</div>
        <div class="desc">ดูสีที่ผังหุ่น แล้วต่อเข้าช่องสีเดียวกันบนบอร์ด</div>

        <div class="card wire-card">
          <div class="wire-stage">
          <svg class="bsvg" viewBox="0 0 720 440" xmlns="http://www.w3.org/2000/svg">
            <image href="shared/illustrations/puppybot6-board.png" x="96" y="0" width="528" height="439" preserveAspectRatio="xMidYMid meet"/>
            <g transform="translate(96 0) scale(0.9496)">
              <g class="bh bh-r"><rect x="3" y="366" width="500" height="88" rx="12" fill="none" stroke="#fff" stroke-width="13"/><rect x="3" y="366" width="500" height="88" rx="12" fill="#dc2626" fill-opacity="0.22" stroke="#dc2626" stroke-width="6"/></g>
              <g class="bh bh-g"><rect x="10" y="168" width="64" height="112" rx="12" fill="none" stroke="#fff" stroke-width="13"/><rect x="10" y="168" width="64" height="112" rx="12" fill="#15803d" fill-opacity="0.22" stroke="#15803d" stroke-width="6"/></g>
              <g class="bh bh-b"><rect x="64" y="2" width="390" height="84" rx="12" fill="none" stroke="#fff" stroke-width="13"/><rect x="64" y="2" width="390" height="84" rx="12" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="6"/></g>
              <g class="bl bl-r"><path d="M268 340 V364" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/><rect x="146" y="290" width="244" height="50" rx="25" fill="#dc2626" stroke="#fff" stroke-width="3"/><text x="268" y="326" text-anchor="middle" class="pill">แดง = เซนเซอร์</text></g>
              <g class="bl bl-g"><path d="M146 226 H76" stroke="#15803d" stroke-width="7" stroke-linecap="round"/><rect x="146" y="201" width="244" height="50" rx="25" fill="#15803d" stroke="#fff" stroke-width="3"/><text x="268" y="237" text-anchor="middle" class="pill">เขียว = เซอร์โว</text></g>
              <g class="bl bl-b"><path d="M268 118 V88" stroke="#0284c7" stroke-width="7" stroke-linecap="round"/><rect x="146" y="118" width="244" height="50" rx="25" fill="#0284c7" stroke="#fff" stroke-width="3"/><text x="268" y="154" text-anchor="middle" class="pill">ฟ้า = มอเตอร์</text></g>
            </g>
          <g transform="translate(96 0) scale(0.9496)">
              <g class="tg tg-1"><rect x="112" y="22" width="150" height="44" rx="22" fill="#0b2a44" stroke="#fff" stroke-width="3"/><text x="187" y="54" text-anchor="middle" class="pill">เสียบ</text></g>
              <g class="tg tg-2"><rect x="278" y="22" width="178" height="44" rx="22" fill="#0b2a44" stroke="#fff" stroke-width="3"/><text x="367" y="54" text-anchor="middle" class="pill">ขันสกรู</text></g>
            </g>
          </svg>
          </div>
          <div class="legend">
            <span class="lg l1"><i style="background:#dc2626"></i><span>แดง<br>เซนเซอร์</span></span>
            <span class="lg l2"><i style="background:#15803d"></i><span>เขียว<br>เซอร์โว</span></span>
            <span class="lg l3"><i style="background:#0284c7"></i><span>ฟ้า<br>มอเตอร์</span></span>
          </div>
        </div>

        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">2<small>/6</small></div><div class="t">ต่อสาย</div></div>
      </div>

      <!-- Scene 3b: ตำแหน่งแต่ละช่องบนหุ่น -->
      <div id="s3b" class="clip scene" data-start="@@S:s3b@@" data-duration="@@D:s3b@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="compass" style="color: var(--blue)"></i>ตำแหน่งบนตัวหุ่น</div>
        <div class="desc">มองหุ่นจากด้านบน ด้านหน้าอยู่ข้างบน</div>

        <div class="card wire-card">
          <div class="wire-stage">
          <svg class="rsvg" viewBox="0 0 720 410" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
            <g class="dir-front">
              <path d="M360 84 V54 M345 68 L360 53 L375 68" fill="none" stroke="#1d2433" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="360" y="42" text-anchor="middle" class="dir">ด้านหน้า</text>
            </g>
            <g class="dir-back">
              <path d="M360 334 V362 M345 348 L360 363 L375 348" fill="none" stroke="#1d2433" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="360" y="396" text-anchor="middle" class="dir">ด้านหลัง</text>
            </g>
            <text class="dir dir-left" x="100" y="238" text-anchor="middle">ซ้าย</text>
            <text class="dir dir-right" x="620" y="238" text-anchor="middle">ขวา</text>

            <!-- robot seen from above -->
            <rect x="200" y="112" width="40" height="78" rx="10" fill="#475569" stroke="#1d2433" stroke-width="4"/>
            <rect x="200" y="240" width="40" height="78" rx="10" fill="#475569" stroke="#1d2433" stroke-width="4"/>
            <rect x="480" y="112" width="40" height="78" rx="10" fill="#475569" stroke="#1d2433" stroke-width="4"/>
            <rect x="480" y="240" width="40" height="78" rx="10" fill="#475569" stroke="#1d2433" stroke-width="4"/>
            <rect x="250" y="100" width="220" height="230" rx="26" fill="#e2e8f0" stroke="#1d2433" stroke-width="5"/>

            <g class="dA">
              <g class="pin"><circle cx="290" cy="132" r="19" fill="#dc2626" stroke="#1d2433" stroke-width="3"/><text x="290" y="139" text-anchor="middle" class="dl" data-layout-ignore>A0</text></g>
              <g class="pin"><circle cx="360" cy="132" r="19" fill="#dc2626" stroke="#1d2433" stroke-width="3"/><text x="360" y="139" text-anchor="middle" class="dl" data-layout-ignore>A1</text></g>
              <g class="pin"><circle cx="430" cy="132" r="19" fill="#dc2626" stroke="#1d2433" stroke-width="3"/><text x="430" y="139" text-anchor="middle" class="dl" data-layout-ignore>A2</text></g>
              <g class="pin"><circle cx="290" cy="300" r="19" fill="#dc2626" stroke="#1d2433" stroke-width="3"/><text x="290" y="307" text-anchor="middle" class="dl" data-layout-ignore>A3</text></g>
              <g class="pin"><circle cx="360" cy="300" r="19" fill="#dc2626" stroke="#1d2433" stroke-width="3"/><text x="360" y="307" text-anchor="middle" class="dl" data-layout-ignore>A4</text></g>
              <g class="pin"><circle cx="430" cy="300" r="19" fill="#dc2626" stroke="#1d2433" stroke-width="3"/><text x="430" y="307" text-anchor="middle" class="dl" data-layout-ignore>A5</text></g>
            </g>
            <g class="dS">
              <g class="pin"><circle cx="360" cy="190" r="19" fill="#15803d" stroke="#1d2433" stroke-width="3"/><text x="360" y="197" text-anchor="middle" class="dl" data-layout-ignore>S1</text></g>
              <g class="pin"><circle cx="360" cy="245" r="19" fill="#15803d" stroke="#1d2433" stroke-width="3"/><text x="360" y="252" text-anchor="middle" class="dl" data-layout-ignore>S2</text></g>
            </g>
            <g class="dM">
              <g class="pin"><circle cx="290" cy="190" r="19" fill="#0284c7" stroke="#1d2433" stroke-width="3"/><text x="290" y="197" text-anchor="middle" class="dl" data-layout-ignore>M1</text></g>
              <g class="pin"><circle cx="430" cy="190" r="19" fill="#0284c7" stroke="#1d2433" stroke-width="3"/><text x="430" y="197" text-anchor="middle" class="dl" data-layout-ignore>M2</text></g>
              <g class="pin"><circle cx="290" cy="245" r="19" fill="#0284c7" stroke="#1d2433" stroke-width="3"/><text x="290" y="252" text-anchor="middle" class="dl" data-layout-ignore>M3</text></g>
              <g class="pin"><circle cx="430" cy="245" r="19" fill="#0284c7" stroke="#1d2433" stroke-width="3"/><text x="430" y="252" text-anchor="middle" class="dl" data-layout-ignore>M4</text></g>
            </g>
          </svg>
          </div>
          <div class="legend">
            <span class="lg l1"><i style="background:#dc2626"></i><span>แดง<br>เซนเซอร์</span></span>
            <span class="lg l2"><i style="background:#15803d"></i><span>เขียว<br>เซอร์โว</span></span>
            <span class="lg l3"><i style="background:#0284c7"></i><span>ฟ้า<br>มอเตอร์</span></span>
          </div>
        </div>

        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">2<small>/6</small></div><div class="t">ต่อสาย</div></div>
      </div>

      <!-- Scene 4: โปรแกรม KBIDE -->
      <div id="s4" class="clip scene" data-start="@@S:s4@@" data-duration="@@D:s4@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="puzzle" style="color: var(--purple)"></i>โปรแกรม KBIDE</div>
        <div class="desc">เขียนโปรแกรมด้วยการต่อบล็อกคำสั่ง</div>

        <div class="card ide-card">
          <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="716" height="296" rx="14" fill="#ffffff" stroke="#1d2433" stroke-width="3"/>
            <rect x="3" y="3" width="714" height="40" rx="12" fill="#0f766e"/>
            <rect x="3" y="28" width="714" height="15" fill="#0f766e"/>
            <text x="14" y="30" class="ide-m" data-layout-ignore style="font-size:20px">KB·IDE</text>
            <g class="tb" fill="#ffffff" opacity="0.9">
              <circle cx="158" cy="23" r="8"/><circle cx="188" cy="23" r="8"/><circle cx="218" cy="23" r="8"/><circle cx="248" cy="23" r="8"/><circle cx="278" cy="23" r="8"/>
              <circle cx="458" cy="23" r="8"/><circle cx="488" cy="23" r="8"/><circle cx="518" cy="23" r="8"/><circle cx="548" cy="23" r="8"/><circle cx="578" cy="23" r="8"/><circle cx="608" cy="23" r="8"/><circle cx="638" cy="23" r="8"/><circle cx="668" cy="23" r="8"/>
            </g>
            <rect x="3" y="43" width="82" height="252" fill="#0f766e"/>
            <g class="pal">
              <rect x="10" y="52" width="68" height="30" rx="5" fill="#f59e0b"/><rect x="10" y="90" width="68" height="30" rx="5" fill="#38bdf8"/><rect x="10" y="128" width="68" height="30" rx="5" fill="#a78bfa"/>
              <rect x="10" y="166" width="68" height="30" rx="5" fill="#f87171"/><rect x="10" y="204" width="68" height="30" rx="5" fill="#4ade80"/><rect x="10" y="242" width="68" height="30" rx="5" fill="#f472b6"/>
            </g>
            <rect x="85" y="43" width="632" height="252" fill="#f1f5f9"/>
            <g class="blk"><rect x="252" y="98" width="150" height="50" rx="12" fill="#6366f1" stroke="#1d2433" stroke-width="3.5"/>
            <text x="327" y="132" text-anchor="middle" class="ide-t">Setup</text></g>
            <g class="blk"><rect x="252" y="176" width="150" height="50" rx="12" fill="#6366f1" stroke="#1d2433" stroke-width="3.5"/>
            <text x="327" y="210" text-anchor="middle" class="ide-t">Loop</text></g>
            <text class="ide-n lab-setup" x="424" y="131">ทำครั้งเดียว</text>
            <text class="ide-n lab-loop" x="424" y="209">ทำซ้ำไปเรื่อย ๆ</text>

            <g class="hl hl-a"><rect x="6" y="47" width="76" height="244" rx="8" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="44" cy="262" r="17" fill="#2563eb" stroke="#1d2433" stroke-width="3"/><text x="44" y="269" text-anchor="middle" class="ide-m" data-layout-ignore>A</text></g>
            <g class="hl hl-b"><rect x="104" y="6" width="196" height="34" rx="8" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="127" cy="23" r="15" fill="#2563eb" stroke="#1d2433" stroke-width="3"/><text x="127" y="30" text-anchor="middle" class="ide-m" data-layout-ignore>B</text></g>
            <g class="hl hl-c"><rect x="438" y="6" width="272" height="34" rx="8" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="692" cy="23" r="15" fill="#2563eb" stroke="#1d2433" stroke-width="3"/><text x="692" y="30" text-anchor="middle" class="ide-m" data-layout-ignore>C</text></g>
            <g class="hl hl-d"><rect x="228" y="82" width="440" height="160" rx="10" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="250" cy="104" r="0.01" fill="none"/><circle cx="640" cy="220" r="17" fill="#2563eb" stroke="#1d2433" stroke-width="3"/><text x="640" y="227" text-anchor="middle" class="ide-m" data-layout-ignore>D</text></g>
          </svg>
        </div>

        <div class="abcd">
          <div class="card ab la"><span class="l">A</span>แถบคำสั่ง</div>
          <div class="card ab lb"><span class="l">B</span>เลือกบอร์ด·ตั้งค่า</div>
          <div class="card ab lc"><span class="l">C</span>เปิด·บันทึก·อัปโหลด</div>
          <div class="card ab ld"><span class="l">D</span>พื้นที่เขียนโปรแกรม</div>
        </div>

        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">3<small>/6</small></div><div class="t">โปรแกรม KBIDE</div></div>
      </div>

      <!-- Scene 5: อัปโหลดโค้ด -->
      <div id="s5" class="clip scene" data-start="@@S:s5@@" data-duration="@@D:s5@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="upload" style="color: var(--blue)"></i>อัปโหลดโค้ด</div>
        <div class="desc">ส่งโปรแกรมจากคอมเข้าบอร์ด ทำตาม 5 ข้อ</div>

        <div class="steps">
          <div class="card step-row r1"><span class="num-badge">1</span><i class="ic ico" data-i="plug"></i><span class="tt">เสียบสาย USB-C</span><span class="stat"><i class="ic" data-i="check"></i></span></div>
          <div class="card step-row r2"><span class="num-badge">2</span><i class="ic ico" data-i="cpu"></i><span class="tt">เลือกบอร์ด PuppyBot6</span><span class="stat"><i class="ic" data-i="check"></i></span></div>
          <div class="card step-row r3"><span class="num-badge">3</span><i class="ic ico" data-i="settings"></i><span class="tt">กด Setup board</span><span class="stat"><i class="ic" data-i="check"></i></span></div>
          <div class="card step-row r4"><span class="num-badge">4</span><i class="ic ico" data-i="layout-grid"></i><span class="tt">เลือก COM Port</span><span class="stat"><i class="ic" data-i="check"></i></span></div>
          <div class="card step-row r5"><span class="num-badge">5</span><i class="ic ico" data-i="play"></i><span class="tt">กดอัปโหลด รอเครื่องหมายถูก</span><span class="stat"><i class="ic" data-i="check"></i></span></div>
        </div>

        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">4<small>/6</small></div><div class="t">อัปโหลดโค้ด</div></div>
      </div>

      <!-- Scene 6: ทดสอบ -->
      <div id="s6" class="clip scene" data-start="@@S:s6@@" data-duration="@@D:s6@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="clipboard-check" style="color: var(--ok)"></i>ทดสอบอุปกรณ์</div>
        <div class="desc">ลองทีละอย่าง ก่อนลงสนามจริง</div>

        <div class="tests">
          <div class="card test-row t1"><span class="dotb" style="background:#2563eb"><i class="ic" data-i="settings"></i></span><span class="tx"><span class="a">มอเตอร์</span><span class="b">เดินหน้า ถอยหลัง เลี้ยวซ้าย-ขวา</span></span></div>
          <div class="card test-row t2"><span class="dotb" style="background:#7c3aed"><i class="ic" data-i="activity"></i></span><span class="tx"><span class="a">เซนเซอร์</span><span class="b">กดปุ่ม SW1 แล้วดูค่าบนจอ</span></span></div>
          <div class="card test-row t3"><span class="dotb" style="background:#db2777"><i class="ic" data-i="repeat"></i></span><span class="tx"><span class="a">เซอร์โว</span><span class="b">หมุน 90° → 170° → กลับ 90°</span></span></div>
          <div class="card test-row t4"><span class="dotb" style="background:#15803d"><i class="ic" data-i="compass"></i></span><span class="tx"><span class="a">ไจโร</span><span class="b">ตัววัดการหมุน บอกมุมหัน-เอียง</span></span></div>
          <div class="card test-row t5"><span class="dotb" style="background:#b45309"><i class="ic" data-i="rotate-cw"></i></span><span class="tx"><span class="a">Encoder</span><span class="b">ตัวนับรอบล้อ บอกระยะที่วิ่งไป</span></span></div>
        </div>

        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">5<small>/6</small></div><div class="t">ทดสอบ</div></div>
      </div>

      <!-- Scene 7: ลงสนามจริง -->
      <div id="s7" class="clip scene" data-start="@@S:s7@@" data-duration="@@D:s7@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="flag" style="color: var(--accent)"></i>ลงสนามจริง</div>
        <div class="desc">ไจโรคุมทิศ + Encoder นับระยะ</div>

        <div class="card field-card">
          <svg viewBox="0 -8 720 348" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="40" width="576" height="288" fill="#ffffff" stroke="#1d2433" stroke-width="4"/>
            <g class="grid" stroke="#94a3b8" stroke-width="2">
              <path d="M112 40V328M184 40V328M256 40V328M328 40V328M400 40V328M472 40V328M544 40V328"/>
              <path d="M40 112H616M40 184H616M40 256H616"/>
            </g>
            <g class="dim dim-w"><path d="M40 30H616M40 23V37M616 23V37" fill="none" stroke="#1d2433" stroke-width="3"/><text x="328" y="22" text-anchor="middle" class="fl2" style="paint-order:stroke;stroke:#f7f7f5;stroke-width:6px">8 ช่อง</text></g>
            <g class="dim dim-h"><path d="M634 40V328M627 40H641M627 328H641" fill="none" stroke="#1d2433" stroke-width="3"/><text x="678" y="176" text-anchor="middle" class="fl2">4</text><text x="678" y="210" text-anchor="middle" class="fl2">ช่อง</text></g>
            <path class="seg1" d="M76 292 V148" fill="none" stroke="#e8461e" stroke-width="8" stroke-linecap="round" stroke-dasharray="144" stroke-dashoffset="0" opacity="0.9"/>
            <path class="seg2" d="M76 148 H292" fill="none" stroke="#e8461e" stroke-width="8" stroke-linecap="round" stroke-dasharray="216" stroke-dashoffset="0" opacity="0.9"/>
            <circle cx="76" cy="292" r="24" fill="#dc2626" stroke="#1d2433" stroke-width="3.5"/><text x="76" y="302" text-anchor="middle" class="fl3">A</text>
            <circle class="pt-b" cx="292" cy="148" r="24" fill="#dc2626" stroke="#1d2433" stroke-width="3.5"/><text class="pt-b fl3" x="292" y="158" text-anchor="middle">B</text>
            <g class="rbt"><g class="rbt-in"><rect x="56" y="272" width="40" height="40" rx="10" fill="#16213a" stroke="#ffd84d" stroke-width="4"/><path d="M76 280 L88 298 H64 Z" fill="#ffd84d"/></g></g>
            <g class="spin-tag"><rect x="104" y="92" width="158" height="40" rx="10" fill="#ffd84d" stroke="#1d2433" stroke-width="3"/><text x="183" y="121" text-anchor="middle" class="fl">Spin 90°</text></g>
          </svg>
        </div>

        <div class="field-chips">
          <span class="sticker ok1" style="--fill:#dcfce7">1 ช่อง = 30 ซม.</span>
          <span class="sticker ok2" style="--fill:#e0f2fe">ไจโร คุมทิศ</span>
          <span class="sticker ok3" style="--fill:#ffedd5">Encoder นับระยะ</span>
        </div>

        <div class="fn-row"><div class="fn-block fnb"><i class="ic" data-i="puzzle"></i>ฟังก์ชัน เลี้ยวขวา <b>Spin 90</b></div></div>

        <div class="card stepcard"><div class="k">ขั้นที่</div><div class="n">6<small>/6</small></div><div class="t">ลงสนาม</div></div>
      </div>

      <!-- Scene 8: สรุป + ติดต่อ -->
      <div id="s8" class="clip scene" data-start="@@S:s8@@" data-duration="@@D:s8@@" data-track-index="2">
        <div class="ribbon"><i class="ic" data-i="sparkles" style="color: var(--accent)"></i>สรุป 6 ขั้นตอน</div>
        <div class="desc">จากรู้จักบอร์ด ไปจนถึงลงสนาม</div>

        <div class="card sum-card">
          <div class="sum-row b1"><i class="ic" data-i="circle-check"></i><span>รู้จักบอร์ด ต่อสายตามสี</span></div>
          <div class="sum-row b2"><i class="ic" data-i="circle-check"></i><span>เขียนด้วย KBIDE แล้วอัปโหลด</span></div>
          <div class="sum-row b3"><i class="ic" data-i="circle-check"></i><span>ทดสอบทุกอุปกรณ์ก่อนลงสนาม</span></div>
          <div class="sum-row hi b4"><i class="ic" data-i="badge-check"></i><span>ลงสนามได้เลย</span></div>
        </div>

        <div class="card cta-card">
          <div class="k">อยากได้ตัวอย่างโค้ด หรือสอบถามเพิ่มเติม</div>
          <div class="p">ทักเพจ PrinceBot</div>
          <div class="u">princebotshop.com</div>
        </div>

        <div class="card logo-big"><img src="shared/brand/princebot-logo.jpg" alt=""></div>
      </div>

      <!-- mascot: PB_1 (intro) → PB_2 (scenes 2-4) → PB_3 (scenes 5-8) -->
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
      const TOTAL = parseFloat(document.getElementById("root").dataset.duration);
      const A = (sid, key) => START[sid] + CUE[sid][key];

      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;

      const S = (id, q) => q.split(",").map((x) => `#${id} ${x.trim()}`).join(", ");
      const pop = (q, at, extra = {}) => tl.from(q, { scale: 0.72, opacity: 0, duration: 0.4, ease: "back.out(1.8)", ...extra }, at);
      const rise = (q, at, y = 32) => tl.from(q, { y, opacity: 0, duration: 0.45, ease: "power3.out" }, at);
      const slide = (q, at) => tl.from(q, { x: -30, opacity: 0, duration: 0.38, ease: "power3.out" }, at);
      const head = (id) => {
        tl.from(S(id, ".ribbon"), { y: -24, opacity: 0, duration: 0.4, ease: "back.out(1.6)" }, A(id, "head"));
        tl.from(S(id, ".desc"), { y: 18, opacity: 0, duration: 0.35, ease: "power2.out" }, A(id, "head") + 0.14);
      };
      const step = (id) => rise(S(id, ".stepcard"), A(id, "step"), 36);
      const pulse = (q, at, extra = {}) => tl.to(q, { scale: 1.12, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut", ...extra }, at);

      // ---------- Scene 1: cover (complete at t = 0; only emphasis motion) ----------
      tl.to(S("s1", ".hero-arrow"), { x: 8, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s1", "arrow"));
      tl.to(S("s1", ".hero-board"), { y: -8, duration: 0.28, yoyo: true, repeat: 1, ease: "power2.out" }, A("s1", "board"));
      tl.to(S("s1", ".hero-robot"), { y: -8, duration: 0.28, yoyo: true, repeat: 1, ease: "power2.out" }, A("s1", "robot"));
      CUE.s1.road.forEach((t, i) => {
        tl.to(S("s1", `.rm:nth-child(${i + 1}) .rdot`), { scale: 1.22, backgroundColor: "#4ade80", transformOrigin: "50% 50%", duration: 0.22, yoyo: true, repeat: 1, ease: "sine.inOut" }, START.s1 + t);
      });
      tl.to(S("s1", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 7, ease: "sine.inOut" }, 0);

      // ---------- Scene 2: board ----------
      head("s2"); step("s2");
      rise(S("s2", ".board-card"), A("s2", "card"));
      ["c1", "c2", "c3", "c4", "c5", "c6"].forEach((k) => rise(S("s2", "." + k), A("s2", k), 28));
      tl.to(S("s2", ".board-card img"), { y: -7, duration: 0.9, yoyo: true, repeat: 9, ease: "sine.inOut" }, A("s2", "card") + 0.6);

      // ---------- Scene 3a: colours -> where they plug in on the real board ----------
      head("s3"); step("s3");
      rise(S("s3", ".wire-card"), A("s3", "card"));
      [["l1", "chip1"], ["l2", "chip2"], ["l3", "chip3"]].forEach(([c, k]) => pop(S("s3", "." + c), A("s3", k), { y: 12 }));
      tl.to(S("s3", ".bsvg image"), { scale: 1.03, transformOrigin: "50% 50%", duration: 1.1, yoyo: true, repeat: 21, ease: "sine.inOut" }, A("s3", "card") + 0.8);
      [["r", "red"], ["g", "green"], ["b", "blue"]].forEach(([c, key]) => {
        tl.from(S("s3", ".bh-" + c), { opacity: 0, scale: 0.9, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)" }, A("s3", key));
        tl.from(S("s3", ".bl-" + c), { opacity: 0, y: 10, duration: 0.35, ease: "power3.out" }, A("s3", key) + 0.1);
        tl.to(S("s3", ".bh-" + c + " rect"), { strokeWidth: 10, duration: 0.3, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s3", key) + 0.5);
      });
      tl.from(S("s3", ".tg-1"), { opacity: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, A("s3", "tag1"));
      tl.from(S("s3", ".tg-2"), { opacity: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, A("s3", "tag2"));
      tl.to(S("s3", ".bh-b rect"), { strokeWidth: 10, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s3", "tag1") + 0.4);

      // ---------- Scene 3b: every port on the robot seen from above ----------
      head("s3b"); step("s3b");
      rise(S("s3b", ".wire-card"), A("s3b", "card"));
      tl.to(S("s3b", ".rsvg"), { y: -6, duration: 1.1, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s3b", "card") + 0.6);
      tl.from(S("s3b", ".dir-front"), { opacity: 0, duration: 0.3 }, A("s3b", "front"));
      tl.to(S("s3b", ".dir-front path"), { y: -8, duration: 0.25, yoyo: true, repeat: 21, ease: "sine.inOut" }, A("s3b", "front"));
      tl.from(S("s3b", ".dir-back"), { opacity: 0, duration: 0.3 }, A("s3b", "back"));
      tl.to(S("s3b", ".dir-back path"), { y: 8, duration: 0.25, yoyo: true, repeat: 15, ease: "sine.inOut" }, A("s3b", "back"));
      tl.from(S("s3b", ".dir-left, .dir-right"), { opacity: 0, duration: 0.4 }, A("s3b", "side"));
      const popPins = (q, at, st) => tl.from(S("s3b", q), { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2.4)", stagger: st }, at);
      pop(S("s3b", ".l1"), A("s3b", "chipR"), { y: 12 });
      tl.to(S("s3b", ".l1"), { scale: 1.1, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 5, ease: "sine.inOut" }, A("s3b", "chipR") + 0.6);
      popPins(".dA .pin:nth-child(-n+3)", A("s3b", "a02"), 0.7);
      tl.to(S("s3b", ".dA .pin:nth-child(-n+3)"), { scale: 1.18, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 7, ease: "sine.inOut" }, A("s3b", "a02") + 2.4);
      popPins(".dA .pin:nth-child(n+4)", A("s3b", "a35"), 0.6);
      pop(S("s3b", ".l2"), A("s3b", "chipG"), { y: 12 });
      popPins(".dS .pin:nth-child(1)", A("s3b", "s1"), 0);
      popPins(".dS .pin:nth-child(2)", A("s3b", "s2"), 0);
      pop(S("s3b", ".l3"), A("s3b", "chipB"), { y: 12 });
      ["m1", "m2", "m3", "m4"].forEach((k, i) => popPins(".dM .pin:nth-child(" + (i + 1) + ")", A("s3b", k), 0));
      tl.to(S("s3b", ".pin"), { scale: 1.12, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 11, ease: "sine.inOut" }, A("s3b", "all"));

      // ---------- Scene 4: KBIDE ----------
      head("s4"); step("s4");
      rise(S("s4", ".ide-card"), A("s4", "win"));
      tl.from(S("s4", ".pal rect"), { x: -30, opacity: 0, duration: 0.3, ease: "power2.out", stagger: 0.14 }, A("s4", "win") + 1.2);
      tl.from(S("s4", ".tb circle"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.25, ease: "back.out(2.4)", stagger: 0.07 }, A("s4", "win") + 2.3);
      tl.from(S("s4", ".blk"), { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)", stagger: 0.5 }, A("s4", "win") + 3.3);
      ["a", "b", "c", "d"].forEach((k) => {
        tl.from(S("s4", ".hl-" + k), { scale: 0.86, opacity: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)" }, A("s4", "h" + k));
        rise(S("s4", ".l" + k), A("s4", "h" + k), 22);
      });
      tl.from(S("s4", ".lab-setup"), { x: -18, opacity: 0, duration: 0.4, ease: "power3.out" }, A("s4", "setup"));
      tl.from(S("s4", ".lab-loop"), { x: -18, opacity: 0, duration: 0.4, ease: "power3.out" }, A("s4", "loop"));
      tl.to(S("s4", ".hl-d rect"), { strokeWidth: 8, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s4", "loop") + 0.5);

      // ---------- Scene 5: upload ----------
      head("s5"); step("s5");
      ["r1", "r2", "r3", "r4", "r5"].forEach((k, i) => {
        rise(S("s5", "." + k), A("s5", k), 28);
        const okAt = i < 4 ? A("s5", k) + 1.0 : A("s5", "done");
        tl.to(S("s5", `.${k} .stat`), { backgroundColor: "#16a34a", borderColor: "#166534", duration: 0.2 }, okAt);
        tl.to(S("s5", `.${k} .stat .ic`), { opacity: 1, scale: 1, duration: 0.2 }, okAt);
      });
      tl.fromTo(S("s5", ".r5 .stat"), { scale: 1 }, { scale: 1.3, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s5", "done"));

      // ---------- Scene 6: tests ----------
      head("s6"); step("s6");
      ["t1", "t2", "t3", "t4", "t5"].forEach((k) => {
        rise(S("s6", "." + k), A("s6", k), 28);
        tl.from(S("s6", `.${k} .dotb`), { scale: 0.5, duration: 0.4, ease: "back.out(2.4)" }, A("s6", k) + 0.1);
        [1.6, 2.9].forEach((d) => tl.to(S("s6", `.${k} .dotb`), { scale: 1.16, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, A("s6", k) + d));
      });

      // ---------- Scene 7: field ----------
      head("s7"); step("s7");
      rise(S("s7", ".field-card"), A("s7", "field"));
      tl.from(S("s7", ".dim-w"), { opacity: 0, y: 10, duration: 0.4, ease: "power2.out" }, A("s7", "cells"));
      tl.from(S("s7", ".dim-h"), { opacity: 0, x: -10, duration: 0.4, ease: "power2.out" }, A("s7", "cells") + 0.5);
      pop(S("s7", ".ok1"), A("s7", "chip1"), { y: 14 });
      pop(S("s7", ".ok2"), A("s7", "chip2"), { y: 14 });
      pop(S("s7", ".ok3"), A("s7", "chip3"), { y: 14 });
      // robot token: straight (gyro + encoder), then turn right 90°, then straight again to B
      tl.set(S("s7", ".seg1"), { strokeDashoffset: 144 }, 0);
      tl.set(S("s7", ".seg2"), { strokeDashoffset: 216 }, 0);
      tl.set(S("s7", ".spin-tag"), { opacity: 0 }, 0);
      tl.to(S("s7", ".rbt"), { y: -144, duration: 1.6, ease: "power1.inOut" }, A("s7", "run"));
      tl.to(S("s7", ".seg1"), { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut" }, A("s7", "run"));
      tl.to(S("s7", ".rbt-in"), { rotation: 90, svgOrigin: "76 292", duration: 0.45, ease: "power2.inOut" }, A("s7", "turn"));
      tl.to(S("s7", ".spin-tag"), { opacity: 1, duration: 0.3 }, A("s7", "turn"));
      tl.to(S("s7", ".rbt"), { x: 216, duration: 1.3, ease: "power1.inOut" }, A("s7", "turn") + 0.5);
      tl.to(S("s7", ".seg2"), { strokeDashoffset: 0, duration: 1.3, ease: "power1.inOut" }, A("s7", "turn") + 0.5);
      tl.from(S("s7", ".fnb"), { y: 26, opacity: 0, scale: 0.85, duration: 0.45, ease: "back.out(1.8)" }, A("s7", "fn"));
      pulse(S("s7", ".pt-b"), A("s7", "fn") + 1.7, { scale: 1.25 });
      tl.to(S("s7", ".fnb"), { rotation: -2.5, transformOrigin: "50% 50%", duration: 0.22, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s7", "fn") + 2.8);

      // ---------- Scene 8: summary ----------
      head("s8");
      ["b1", "b2", "b3", "b4"].forEach((k) => slide(S("s8", "." + k), A("s8", k)));
      rise(S("s8", ".cta-card"), A("s8", "cta"), 30);
      tl.to(S("s8", ".cta-card .u"), { scale: 1.08, transformOrigin: "50% 50%", duration: 0.28, yoyo: true, repeat: 3, ease: "sine.inOut" }, A("s8", "url"));
      tl.to(S("s8", ".logo-big"), { y: -6, duration: 1.1, yoyo: true, repeat: 9, ease: "sine.inOut" }, START.s8);

      // ---------- mascot swap PB_1 → PB_2 → PB_3 ----------
      gsap.set("#pb2, #pb3", { opacity: 0 });
      const swap = (from, to, at) => {
        tl.to(from, { opacity: 0, duration: 0.18 }, at);
        tl.to(to, { opacity: 1, duration: 0.18 }, at);
      };
      swap("#pb1", "#pb2", START.s2 - 0.05);
      swap("#pb2", "#pb3", START.s5 - 0.05);

      // ===== talking motion, driven by the seek time (QUIET = pauses between voice lines) =====
      @@QUIET@@
      const CUTS = Object.keys(START).map((k) => START[k]).filter((t) => t > 0);
      const pbw = document.getElementById("pbw");
      const shadow = document.getElementById("pbshadow");
      const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
      const shiftAt = (t) => 150 * (1 - ease((t - (START.s2 - 0.1)) / 0.5) + ease((t - (START.s8 - 0.1)) / 0.5));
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
