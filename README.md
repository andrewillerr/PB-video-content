# @princebot — คลิปสอนเทคแบบสั้น

ซีรีส์คลิปแนวตั้ง 9:16 (1080×1920) อธิบายเรื่องเทคเป็นภาษาไทย ไม่มีเสียงพากย์ มีเสียงประกอบ ลายน้ำ `@princebot`
ทุกคลิปสร้างด้วย [HyperFrames](https://hyperframes.heygen.com) (วิดีโอจาก HTML + GSAP) — 1 โฟลเดอร์ = 1 คลิป

## โครงสร้างโปรเจกต์

```
my-video/
├── videos/
│   └── NN-หมวด/NN-หัวข้อ/       # 1 คลิป = 1 โปรเจกต์ HyperFrames
│       ├── index.html           # composition หลัก (ฉาก + timeline)
│       ├── voice.mp3            # เสียงพากย์
│       ├── sfx-cues.json        # เวลาเสียงประกอบ → สร้าง <audio> ด้วย sync-sfx
│       ├── hyperframes.json  meta.json
│       ├── shared → ../../../shared   # symlink เดียว: index.html อ้าง shared/fonts/…, shared/icons/light/…
│       └── renders/             # MP4 ที่ render แล้ว (ไม่เก็บใน git)
├── shared/                      # ของใช้ร่วม — มีชุดเดียว ทุกคลิปลิงก์มาที่นี่
│   ├── fonts/  sfx/  icons/light/  character/  illustrations/  me/
│   └── runtime/                 # theme.css + motion.js ที่ทุกคลิปใช้
├── app/                         # หน้าเว็บ Video Manager (Vite + React + Tailwind) · vite.config.js อยู่ที่ root
├── content.json                 # รายการหัวข้อ + สถานะ ที่หน้า Track content อ่าน
├── scripts/                     # เครื่องมือช่วยทำคลิป (ดูด้านล่าง)
├── CONTENT-TRACKER.md           # รายการคลิปทั้งหมด + สถานะ + ไฟล์ render
├── LAYOUT-RULES.md              # กฎการทำคลิป (ต้องอ่านก่อนทำ/แก้ทุกครั้ง)
└── CLAUDE.md                    # คำสั่งสำหรับ AI agent ที่ช่วยทำคลิป
```

### ตั้งชื่อโฟลเดอร์

`videos/NN-หมวด/NN-หัวข้อ` — เลข 2 หลักทั้งสองชั้น

- เลขหมวดตรงกับหัวข้อ `## N.` ใน [CONTENT-TRACKER.md](CONTENT-TRACKER.md)
- เลขคลิปเรียงต่อจากคลิปล่าสุดในหมวด
- ชื่อหัวข้อไม่ต้องซ้ำชื่อหมวด → `05-algorithms-ds/01-big-o` (ไม่ใช่ `algo-1-big-o`)

## หมวดคลิป

หมวดแบ่งตาม Knowledge Map for Software Engineering

| # | หมวด | คลิป |
|---|---|---|
| 01 | Distributed Systems & Databases (`01-distributed-db`) | s3-upload · search-engine |
| 02 | Software Engineering Practices (`02-se-practices`) | |
| 03 | Testing (`03-testing`) | testing |
| 04 | Tools (`04-tools`) | version-control · git-commands · debugger-nestjs · logging |
| 05 | Algorithms & Data Structures (`05-algorithms-ds`) | |
| 06 | Software Architecture (`06-architecture`) | proxy-gateway-lb |
| 07 | Programming Paradigms (`07-paradigms`) | |
| 08 | Security (`08-security`) | |
| 09 | Documentation (`09-documentation`) | |
| 10 | Network (`10-network`) | |

สถานะ ความยาว และชื่อไฟล์ render ล่าสุดของแต่ละคลิปอยู่ใน [CONTENT-TRACKER.md](CONTENT-TRACKER.md)

## เริ่มต้น

```bash
npm install          # ไอคอน + หน้าเว็บ (Vite, React, Tailwind, three)
npm run app          # หน้าเว็บ Video Manager → http://localhost:5173
```

หน้าเว็บ (`app/`, style จาก my-resume) อ่านข้อมูลจาก repo อย่างเดียว: คลิปใน `videos/`, render, `voice.mp3` / `voice.json` และรายการหัวข้อใน [content.json](content.json) ยังไม่มี API จึงยังเขียนไฟล์ไม่ได้ ที่แก้ในหน้าคลิปเก็บในเบราว์เซอร์ แล้วดาวน์โหลดเป็น `clip.json` / `voice.json`

ทุกคำสั่งรันที่ root แล้วส่งโฟลเดอร์คลิปต่อท้าย (CLI pin `hyperframes@0.8.207` ไว้ที่ `package.json` ของ root ที่เดียว):

```bash
npm run check -- videos/NN-หมวด/NN-หัวข้อ      # lint + runtime + layout + motion + contrast — ต้องผ่านก่อน render
npm run snapshot -- videos/NN-หมวด/NN-หัวข้อ --at 1,5,10
npm run render -- videos/NN-หมวด/NN-หัวข้อ     # render เป็น MP4
npx hyperframes@0.8.207 preview --background videos/NN-หมวด/NN-หัวข้อ   # Studio preview (หยุดด้วย --stop)
```

## ทำคลิปใหม่

1. สร้างโปรเจกต์: `npx hyperframes init videos/NN-หมวด/NN-หัวข้อ --non-interactive --example=blank`
   แล้วลบ `package.json`, `assets/` ที่ init สร้างมา (ไม่ใช้ `assets/` แล้ว) (หรือคัดลอก `hyperframes.json` / `meta.json` จากคลิปที่ใกล้เคียง แล้วแก้ชื่อ)
2. ลิงก์ของใช้ร่วม: `npm run link -- videos/NN-หมวด/NN-หัวข้อ` · วางเสียงพากย์ที่ `voice.mp3` ในโฟลเดอร์คลิป
3. เขียน `index.html` ตาม [LAYOUT-RULES.md](LAYOUT-RULES.md)
4. ใส่เวลาเสียงใน `sfx-cues.json` แล้ว `node scripts/sync-sfx.mjs videos/NN-หมวด/NN-หัวข้อ`
5. `npm run check -- <dir>` → `npm run render -- <dir>` → ดูเฟรมสุดท้ายของทุกฉากตามเช็กลิสต์ใน LAYOUT-RULES
6. เพิ่มแถวใน [CONTENT-TRACKER.md](CONTENT-TRACKER.md)

## สคริปต์

| สคริปต์ | ทำอะไร |
|---|---|
| `scripts/link-shared.mjs [dir…]` | ทำ symlink `shared` ในโฟลเดอร์คลิปชี้ไป `shared/` ของ root (ไม่ใส่ dir = ทุกคลิป, ซ่อม link ที่เสียหลังย้ายโฟลเดอร์) |
| `scripts/make-backgrounds.mjs [id…]` | วาดฉากหลัง 1080×1920 ลง `shared/backgrounds/<id>/` (svg + meta.json) ใช้ในคลิปด้วย `#bg { background: url("shared/backgrounds/<id>/<id>.svg") center / cover; }` · กระดานดำวาดมือ ไม่ได้มาจากสคริปต์นี้ |
| `scripts/sync-sfx.mjs <dir>` | อ่าน `sfx-cues.json` แล้วเขียนแท็ก `<audio>` ลงระหว่าง `<!--SFX:start-->` … `<!--SFX:end-->` |
| `scripts/emoji-to-icons.mjs <dir…>` | เปลี่ยน emoji ใน `index.html` เป็นไอคอน Lucide แบบ inline SVG (เพิ่ม emoji ใหม่ใน `MAP`) |
| `scripts/extract-icons.mjs light shared/icons/light <name…>` | ดึงโลโก้แบรนด์จาก `tech-stack-icons` เป็นไฟล์ SVG (หรือ `npm run icons -- …`) |

## กฎหลัก (ย่อ)

รายละเอียดเต็มใน [LAYOUT-RULES.md](LAYOUT-RULES.md)

- **พื้นที่:** เนื้อหาอยู่ระหว่าง y 320–1600 · ขอบซ้ายขวา ≥ 90px · จัดกลางจอ ไม่กองครึ่งบน
- **ภาษา:** ไทยง่าย ๆ สำหรับมือใหม่ ศัพท์เทคนิคต้องมีคำอธิบาย · ไม่มีคำ/ตัวเลข/เครื่องหมายหลุดบรรทัดคนเดียว
- **จังหวะ:** ข้อความขึ้นห่างกัน ≥ 2.2 วิ · ข้อสุดท้ายของฉากค้าง ≥ 3 วิ
- **ไอคอน:** ไม่ใช้ emoji — โลโก้จาก `tech-stack-icons`, ไอคอนทั่วไปจาก Lucide
- **เสียง:** ทุก cue ต้องตรงกับ animation จริง
- **ของใช้ร่วม:** ฟอนต์ เสียง ไอคอน แก้ที่ `shared/` เท่านั้น

## Git

ไม่เก็บ: `node_modules/`, `renders/` และไฟล์วิดีโอ, `.hyperframes/` (cache), ไฟล์ boilerplate ในโฟลเดอร์คลิป — ดู [.gitignore](.gitignore)
ไฟล์ MP4 ที่ render แล้วจึงอยู่แค่ในเครื่อง ควรสำรองแยกเอง
