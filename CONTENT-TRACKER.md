# Content Tracker — @princebot

## รูปแบบคลิป v2 (ตั้งแต่ 27 ต.ค. 2026)

- แนวตั้ง 9:16 (1080×1920) · ลายน้ำ `@princebot` ที่ y = 1690
- มีเสียงพากย์ภาษาไทย ความยาวคลิปเท่ากับเสียงพากย์ บวกค้างฉากจบ ~1.5 วิ
- ตัวเดินเรื่องคือตัวการ์ตูน 3D ของช่อง (ตัวตัน ใส่แว่น สะพายเป้) จาก `darwing/me-3d-chunky/` ขยับปากตามเสียงพูด เปลี่ยนท่าตามประโยค
- ทุกฉากมีกล่องคำพูด (ข้อความตามที่พากย์) + แผง terminal / โค้ด / ไดอะแกรม + การ์ดภาพประกอบ บนฉากหลังออฟฟิศเบลอโทนฟ้า
- วาง storyboard ก่อนทำ (ช่องละประโยค) แล้วตั้งเวลาแต่ละฉากตามเสียงพากย์จริง
- กฎ layout / ภาษา / จังหวะ / ไอคอน / เสียง ยังใช้ [LAYOUT-RULES.md](LAYOUT-RULES.md) ทุกข้อ ยกเว้นธีมสีครีมของ v1

สถานะ: ✅ render แล้ว · 🟡 ทำเสร็จ รอ render · 🎙️ รอไฟล์เสียง · ⬜ ยังไม่ทำ

---

## คลิป v2

| หมวด | # | หัวข้อ | ความยาว | สถานะ | โฟลเดอร์ |
|---|---|---|---|---|---|
| 1. Distributed Systems & Databases | 1 | อัปโหลดไฟล์ขึ้น S3 (IAM · Bucket · Object · Metadata · เก็บ path ใน Database) | 55.5 วิ | ✅ `renders/s3-upload.mp4` | `videos/01-distributed-db/01-s3-upload/` |
| 1. Distributed Systems & Databases | 2 | Search Engine ทำงานยังไง (Crawling · Indexing · Ranking) · ชุด casual | 43 วิ | ✅ `renders/search-engine.mp4` | `videos/01-distributed-db/02-search-engine/` |
| 3. Testing | 1 | Software Testing: Unit · Integration · E2E · ชุด hoodie | 79.6 วิ | ✅ `renders/testing.mp4` | `videos/03-testing/01-testing/` |
| 4. Tools | 1 | Git ทำงานยังไง (add · commit · branch · merge · conflict) | 40.5 วิ | ✅ `renders/version-control.mp4` | `videos/04-tools/01-version-control/` |
| 4. Tools | 2 | Git 10 คำสั่งที่ช่วยชีวิตตอนทำงานเป็นทีม · ชุด suit | 64.5 วิ | ✅ `renders/git-commands.mp4` | `videos/04-tools/02-git-commands/` |
| 4. Tools | 3 | Debugger & Profiling ใน NestJS (breakpoint · Step Over · memory leak) · ชุด hoodie | 68.2 วิ | ✅ `renders/debugger-nestjs.mp4` | `videos/04-tools/03-debugger-nestjs/` |
| 4. Tools | 4 | Logging & Monitoring (NestJS Logger · Prometheus · Grafana) · ชุด hoodie นั่งโต๊ะไมค์ | 73 วิ | ✅ `renders/logging.mp4` | `videos/04-tools/04-logging/` |
| 6. Software Architecture | 1 | Reverse Proxy vs API Gateway vs Load Balancer | 61 วิ | ✅ `renders/proxy-gateway-lb.mp4` | `videos/06-architecture/01-proxy-gateway-lb/` |
| 8. Security | 1 | Session vs JWT (Session ID ใน Cookie · Token + ลายเซ็น · Payload อ่านได้) · ชุด casual นั่งโต๊ะไมค์ | 95 วิ | ✅ `renders/jwt.mp4` | `videos/08-security/01-jwt/` |
| 8. Security | 2 | ฐานข้อมูลรั่ว Password ต้องไม่รั่ว (Plain Text · Hashing · Salt · bcrypt) · ชุด casual นั่งโต๊ะไมค์ | 27.5 วิ | ✅ `renders/password-leak.mp4` | `videos/08-security/02-password-leak/` |
| 8. Security | 3 | CORS Error (Same-Origin Policy · Port 3000 vs 4000 · app.enableCors() ใน NestJS · CORS ไม่ใช่ Authentication) · ชุด casual นั่งโต๊ะไมค์ | 40.3 วิ | ✅ `renders/cors.mp4` | `videos/08-security/03-cors/` |
| 10. Network | 1 | OSI Model 7 Layers (Physical · Data Link · Network · Transport · Session · Presentation · Application) · ชุด overalls นั่งโต๊ะไมค์ ฉาก server-room | 48 วิ | ✅ `renders/osi-model.mp4` | `videos/10-network/01-osi-model/` |
| 10. Network | 2 | DNS (Domain Name System แปลงชื่อ Domain เป็น IP Address · ค้นหา DNS ก่อนถ้ายังไม่มีใน Cache · DNS มีปัญหาแต่ Server ยังทำงานปกติ) · ชุด overalls นั่งโต๊ะไมค์ ฉาก server-room | 37.2 วิ | ✅ `renders/dns.mp4` | `videos/10-network/02-dns/` |
| 10. Network | 3 | TCP และ UDP (TCP ส่งข้อมูลอย่างเชื่อถือได้ ตรวจสอบและจัดการข้อมูลที่สูญหาย · UDP ขั้นตอนน้อยกว่า ไม่รับประกันการส่งถึงหรือลำดับ เหมาะกับงานที่ต้องการลดความหน่วง · เลือกตามลักษณะงาน) · ชุด overalls นั่งโต๊ะไมค์ ฉาก server-room | 42.2 วิ | ✅ `renders/tcp-udp.mp4` | `videos/10-network/03-tcp-udp/` |
| 10. Network | 4 | HTTP และ HTTPS (HTTP ไม่ได้เข้ารหัสข้อมูล · HTTPS ใช้ TLS เข้ารหัสการสื่อสาร · Certificate ยืนยันตัวตนของ Server · ไม่ได้มีไว้แค่รูปกุญแจบน Browser) · ชุด overalls นั่งโต๊ะไมค์ ฉาก server-room | 44.4 วิ | ✅ `renders/http-https.mp4` | `videos/10-network/04-http-https/` |
| 10. Network | 5 | Private IP, Public IP และ NAT (Private IP ใช้ในวงเครือข่าย · Public IP ใช้สื่อสารภายนอก · Router ใช้ NAT แปลง IP/Port และบันทึก Mapping เพื่อส่งข้อมูลกลับถูกเครื่อง) · ชุด overalls นั่งโต๊ะไมค์ ฉาก server-room | 44.0 วิ | ✅ `renders/pub-priv-ip.mp4` | `videos/10-network/05-pub-priv-ip/` |
| 10. Network | 6 | Network Design (ทำไมต้องคิดเผื่ออนาคต · 3 เสาหลัก: Scalability, High Availability, Manageability · 3 Layers: Core, Distribution, Access · Modular, Redundancy, Capacity · Documentation) · ชุด overalls นั่งโต๊ะไมค์ ฉาก server-room | 67.4 วิ | ✅ `renders/network-design.mp4` | `videos/10-network/06-network-design/` |
| 12. Robotics | 1 | อุปกรณ์การใช้งานชุดหุ่นยนต์ สพฐ ระดับกลาง — แนะนำอุปกรณ์ 9 ชิ้น (NKP_ONE · TCSensor ×5 · 16GA 1000RPM · LiPo · ล้อ 33 mm · Step Down · ชุดอะคริลิก · ชุดปล่อยลูกบาศก์ · ที่ชาร์จ) · ชุด workshop นั่งโต๊ะไมค์ ฉาก grid-paper · เสียงพากย์ ElevenLabs (บทอยู่ที่ script.txt) | 79.9 วิ | ✅ `renders/intermediate-robot.mp4` | `videos/12-robotics/01-intermediate-robot/` |
| 12. Robotics | 2 | คู่มือบอร์ด PuppyBot6 กับ KBIDE — 6 ขั้นตอน (รู้จักบอร์ด · ต่อสายตามสี แดง/เขียว/ฟ้า · โปรแกรม KBIDE ส่วน A–D · อัปโหลดโค้ด · ทดสอบมอเตอร์/เซนเซอร์/เซอร์โว/ไจโร/Encoder · ลงสนาม 4×8) · มาสคอตหุ่นยนต์ PB_1→PB_2→PB_3 + โลโก้ PrinceBot · ฉาก grid-paper · เสียงพากย์ ElevenLabs (บทที่ script.txt, เวลาทั้งหมดคุมที่ build/build.mjs แล้วรัน `node videos/12-robotics/02-puppybot6-manual/build/build.mjs`) | 166.4 วิ | ✅ `renders/puppybot6-manual.mp4` | `videos/12-robotics/02-puppybot6-manual/` |
| 12. Robotics | 3 | หุ่นยนต์ สพฐ ระดับกลาง ตอน 1 — ชาร์จแบต Lipo ให้ปลอดภัย + รู้จักบอร์ด NKP_ONE (ESP32 · OLED · Knob · Servo · SW1 · ไฟเลี้ยง · M1 M2) · ซีรีส์ 14 ตอน ดู videos/12-robotics/PLAN-intermediate-series.md | 92.0 วิ | ✅ `renders/charge-and-board.mp4` | `videos/12-robotics/03-charge-and-board/` |
| 12. Robotics | 4 | หุ่นยนต์ สพฐ ระดับกลาง ตอน 2 — ประกอบตัวหุ่น 10 ขั้น (มอเตอร์ · โครง · บอร์ด · เซนเซอร์ · ล้อ) | 80.3 วิ | ✅ `renders/assemble.mp4` | `videos/12-robotics/04-assemble/` |
| 12. Robotics | 5 | หุ่นยนต์ สพฐ ระดับกลาง ตอน 3 — ต่อสายไฟ: มอเตอร์ขนาน M1/M2 + เซนเซอร์ (⚠ ยังรอยืนยันชื่อพอร์ตเซนเซอร์ A0–A5 จากภาพหน้า 18 ก่อนใส่ในบท) | ~150 วิ | 🎙️ รอไฟล์เสียง (บทที่ script.txt) | `videos/12-robotics/05-wiring/` |
| 12. Robotics | 6 | หุ่นยนต์ สพฐ ระดับกลาง ตอน 4 — ลง Driver CH340 + KBIDE + โปรแกรมแรกขึ้นจอ OLED | ~85 วิ | 🎙️ รอไฟล์เสียง (บทที่ script.txt) | `videos/12-robotics/06-driver-ide/` |

โพสต์รูป (TikTok Photo Post): `posts/03-testing/01-testing-tools/` เครื่องมือเทสต์ฟรี 5 ตัว (2 ภาพ)

---

## หัวข้อที่ทำแล้ว แยกตามหมวด

หมวดแบ่งตาม Knowledge Map for Software Engineering (ตั้งแต่ 28 ต.ค. 2026): 1 Distributed Systems & Databases · 2 Software Engineering Practices · 3 Testing · 4 Tools · 5 Algorithms & Data Structures · 6 Software Architecture · 7 Programming Paradigms · 8 Security · 9 Documentation · 10 Network (เพิ่ม 28 ต.ค. 2026 นอก Knowledge Map: OSI, TCP/IP, DNS, HTTP) คลิปใหม่ใช้เลขต่อจากคลิปล่าสุดของหมวดนั้น

### 1. Distributed Systems & Databases
- [x] อัปโหลดไฟล์ขึ้น Amazon S3 — คลิป 01
- [x] Search Engine: Crawling · Indexing · Ranking — คลิป 02

### 3. Testing
- [x] Software Testing — Unit · Integration · E2E — คลิป 01

### 4. Tools
- [x] Version Control (Git) — คลิป 01
- [x] Git 10 คำสั่ง (status · diff · log · switch · stash · fetch · pull · restore · revert) — คลิป 02
- [x] Debugging & Profiling (NestJS) — breakpoint · ดูค่าตัวแปร · Step Over · memory leak — คลิป 03
- [x] Logging & Monitoring (NestJS) — Logger · Prometheus · Grafana — คลิป 04

### 6. Software Architecture
- [x] Reverse Proxy vs API Gateway vs Load Balancer — คลิป 01

### 8. Security
- [x] Authentication: Session vs JWT — คลิป 01
- [x] เก็บ Password ให้ปลอดภัยตอนฐานข้อมูลรั่ว: Hashing · Salt · bcrypt — คลิป 02
- [x] CORS Error: Same-Origin Policy · ตั้งค่าใน NestJS — คลิป 03

### 10. Network
- [x] OSI Model 7 Layers — คลิป 01
- [x] DNS (Domain Name System) — คลิป 02
- [x] TCP และ UDP — คลิป 03
- [x] HTTP และ HTTPS (TLS · Certificate) — คลิป 04
- [x] Private IP, Public IP และ NAT — คลิป 05
- [x] Network Design (สถาปัตยกรรม 3 Layers · Scalability · Redundancy · Documentation) — คลิป 06

### 12. Robotics
- [x] หุ่นยนต์ระดับกลาง — แนะนำอุปกรณ์ 9 ชิ้น (NKP_ONE · TCSensor · 16GA · LiPo · Step Down · อะคริลิก · ชุดปล่อยลูกบาศก์) — คลิป 01

---

## เริ่มคลิป v2 ใหม่

1. สร้างโปรเจกต์: `npx hyperframes init videos/<NN-หมวด>/<NN-หัวข้อ> --non-interactive --example=blank`
   - ชื่อโฟลเดอร์เป็น kebab-case ไม่ซ้ำชื่อหมวด (เช่น `07-algorithms/04-graph-search`)
   - ลบ `package.json` และ `assets/` ที่ init สร้างมา (CLI pin ไว้ที่ root แล้ว)
2. ลิงก์ของใช้ร่วม: `npm run link -- videos/<NN-หมวด>/<NN-หัวข้อ>` (สร้าง symlink `shared` ในโฟลเดอร์คลิป ชี้ไป `shared/` ของ root)
   - เสียงใน `shared/sfx`: whoosh · bubble · pop · key · draw · ding · chime · buzz · sparkle · thud · tick · open · close — สร้างใหม่ได้ด้วย `sh scripts/make-sfx.sh`
   - ตัว 3D: อยู่ที่ `shared/character/character.js` (ผ่านลิงก์ `shared`) · `import { buildCharacter } from "./shared/character/character.js"` แล้ว `buildCharacter(THREE, "ชุด")` · **1 คลิป 1 ชุด** (ไม่เปลี่ยนชุดกลางคลิป) — ชุดที่มี: uniform · suit · casual · workshop · hoodie · overalls (เป้มีเฉพาะ uniform / workshop / hoodie)
   - ธีมและ helper: `<link rel="stylesheet" href="shared/runtime/theme.css">` + `<script src="shared/runtime/motion.js">` (ไฟล์จริงอยู่ที่ `shared/runtime/` แก้ที่นั่นที่เดียว)
3. เสียงพากย์: วางไว้ที่ `voice.mp3` ในโฟลเดอร์คลิป ตรวจขนาดไฟล์ก่อน แล้วหาช่วงเงียบระหว่างประโยคด้วย
   `ffmpeg -i voice.mp3 -af silencedetect=noise=-35dB:d=0.25 -f null -`
   ใช้ช่วงเงียบตั้งเวลาฉาก และใส่ลงตาราง `quiet` ให้ตัวละครหยุดขยับปาก
   - ซับทีละ 1–2 คำ: แก้คำที่ whisper ฟังผิดใน `voice.json` → `words` ก่อน แล้ว `node scripts/make-chunks.mjs videos/<NN-หมวด>/<NN-หัวข้อ> [คำประสม,คั่นด้วยจุลภาค]` เขียน `chunks` ลง `voice.json`
4. ไอคอน: โลโก้แบรนด์ `npm run icons -- light shared/icons/light <ชื่อ>` · ไอคอนทั่วไปใช้ Lucide แบบ inline SVG
5. เสียงประกอบ: เขียนเวลาใน `sfx-cues.json` แล้วรัน `node scripts/sync-sfx.mjs videos/<NN-หมวด>/<NN-หัวข้อ>`
6. ตรวจตาม checklist ท้าย LAYOUT-RULES แล้ว `npm run render -- videos/<NN-หมวด>/<NN-หัวข้อ>` (รันที่ root)
7. ฝังหน้าปก: `node scripts/set-cover.mjs videos/<NN-หมวด>/<NN-หัวข้อ> [วินาที]` (ค่าตั้งต้น = ท้ายฉากแรกที่ข้อความ hook ขึ้นครบ)

---

## เรื่องที่ค้างอยู่

- [ ] แยกแต่ละฉากเป็นไฟล์ย่อยใน `compositions/` ให้แก้ใน Studio ง่ายขึ้น (lint เตือนอยู่)

---

## คลิป v1 (เก็บไว้ในไฟล์ bundle)

ตารางนี้ใช้หมวดเดิมของ v1 (ก่อนจัดหมวดใหม่ 28 ต.ค. 2026)

คลิป v1 ทั้ง 25 คลิป (ไม่มีเสียงพากย์ ธีมครีม `#F9F3CF` และ paper-art) ไม่อยู่ใน repo แล้ว ประวัติ git เดิมเก็บไว้ที่ `~/Movies/my-video-old-history.bundle` (คลิป v1 อยู่ใน commit `84e8e50`) กู้คืนทีละคลิปได้ด้วย
`git fetch ../my-video-old-history.bundle main:old-history && git checkout 84e8e50 -- videos/<NN-หมวด>/<NN-หัวข้อ>`

| หมวด | คลิป |
|---|---|
| 1. Web Communication | 01-protocols-motion |
| 2. SDLC & Models | 01-waterfall · 02-agile-scrum · 03-devops-cicd · 04-spiral-v |
| 3. Implementation & QA | 01-implementation-qa · 02-software-testing |
| 4. DevOps & Cloud | 01-docker-containers |
| 5. Data Structures | 01-arrays-linked-lists · 02-stacks-queues · 03-hash-trees-graphs |
| 6. Databases | 01-relational-sql · 02-nosql · 03-raw-sql-vs-orm |
| 7. Algorithms | 01-big-o · 02-search-linear-binary · 03-sorting-algorithms |
| 8. System Design | 01-scaling-load-balancer · 02-caching-redis-cdn · 03-monolith-microservices |
| 9. Paper-art | 01-web-stack · 02-proxy-forward-reverse · 03-rate-limiter |
| 10. Security | 01-sql-injection · 02-sql-injection-prevention |
