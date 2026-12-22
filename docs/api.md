# ตั้งค่า token โพสต์ Facebook Page และ Instagram

อัปเดต 2026-10-28

## ภาพรวม

การโพสต์ลง Page P The Dev และ IG pantong.dev ใช้ 6 ค่า ทั้งหมดอยู่ใน `.env.local` ที่ root ของโปรเจกต์ ไฟล์นี้อยู่ใน `.gitignore` แล้ว จึงไม่ขึ้น git

| ตัวแปร | ขึ้นต้นด้วย | ค่าตอนนี้ | ใช้ทำอะไร |
| --- | --- | --- | --- |
| `META_APP_ID` | ตัวเลข | 1179152811442822 | ใช้แลก token เป็นแบบอายุยาว |
| `META_APP_SECRET` | ตัวอักษร hex 32 ตัว | ยังไม่ได้ใส่ | ใช้แลก token เป็นแบบอายุยาว |
| `INSTAGRAM_KEY` | `IGAA` | ใช้ได้ | โพสต์ลง IG ผ่าน graph.instagram.com |
| `INSTAGRAM_USER_ID` | `1784` | 17841415413251157 | id ของ pantong.dev |
| `FACEBOOK_PAGE_ID` | ตัวเลข | 1306590502547307 | id ของ Page P The Dev |
| `FACEBOOK_PAGE_KEY` | `EAA` | ยังไม่มีสิทธิ์โพสต์ หมดอายุ 28 ต.ค. 20:00 น. | โพสต์ลง Page ผ่าน graph.facebook.com |

หน้าตาไฟล์:

```
META_APP_ID=1179152811442822
META_APP_SECRET=...
INSTAGRAM_KEY=IGAA...
INSTAGRAM_USER_ID=17841415413251157
FACEBOOK_PAGE_ID=1306590502547307
FACEBOOK_PAGE_KEY=EAA...
```

Token สองตัวนี้ใช้แทนกันไม่ได้: `INSTAGRAM_KEY` ใช้ได้แค่ graph.instagram.com และ `FACEBOOK_PAGE_KEY` ใช้ได้แค่ graph.facebook.com

## META_APP_ID และ META_APP_SECRET

สองค่านี้อยู่ในหน้าตั้งค่าของแอป ไม่ต้องขอใหม่ แค่คัดลอกมา

1. เปิด [developers.facebook.com/apps](https://developers.facebook.com/apps) แล้วเลือกแอป 1179152811442822
2. ไปที่ การตั้งค่าแอป > พื้นฐาน (App settings > Basic)
3. คัดลอก "ID ของแอพ" ใส่ `META_APP_ID`
4. กด "แสดง" ที่ "ข้อมูลลับของแอพ" ใส่รหัสผ่าน Facebook แล้วคัดลอกใส่ `META_APP_SECRET`

Secret ตัวเดิมหลุดไปในแชตแล้ว ให้กด "รีเซ็ต" ที่หน้าเดียวกันก่อน แล้วค่อยใช้ค่าใหม่ ทำก่อนขอ Page token ตามหัวข้อ FACEBOOK_PAGE_KEY จะได้ไม่ต้องทำซ้ำ

## INSTAGRAM_KEY และ INSTAGRAM_USER_ID

`INSTAGRAM_KEY` ที่มีอยู่ใช้ได้แล้ว เช็กเมื่อ 28 ต.ค. ได้ username pantong.dev กลับมา ส่วนนี้ไว้ใช้ตอนต้องขอใหม่

ที่มา: แอป 1179152811442822 > Instagram > API setup with Instagram login

1. ในส่วน "Generate access tokens" กด Add account แล้วล็อกอิน pantong.dev
2. กด Generate token ข้างชื่อบัญชี ได้ token ที่ขึ้นต้นด้วย `IGAA`
3. คัดลอกใส่ `INSTAGRAM_KEY`

บัญชี pantong.dev ต้องเป็นบัญชี Professional (Business หรือ Creator) ถึงจะขอ token แบบนี้ได้

`INSTAGRAM_USER_ID` ได้จากคำสั่งเช็กในหัวข้อสุดท้าย คือค่า `user_id` ใน response (17841415413251157) อย่าใช้ค่า `id` ที่อยู่คู่กัน เพราะเป็นคนละค่า

Token จากหน้านี้เป็นแบบอายุยาว ประมาณ 60 วัน (ตัวเลขจากความจำ ยังไม่ได้เช็กกับเอกสาร Meta) ต่ออายุได้ด้วย `GET https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=<INSTAGRAM_KEY>` ก่อนถึงวันหมดอายุ

## FACEBOOK_PAGE_ID

Page ID ของ P The Dev คือ 1306590502547307 ตัวเลข 61596046257911 ที่อยู่ในลิงก์ `facebook.com/profile.php?id=` เป็น id ของโปรไฟล์ Page เอาไปเรียก Graph API จะได้ error 100 subcode 33

หาได้สองทาง:

- เรียก `GET /me/accounts?fields=id,name` ด้วย user token ค่า `id` คือ Page ID
- ถ้า `/me/accounts` ได้ค่าว่าง ให้เอา user token ไปใส่ใน [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/) ดูที่สิทธิ์ `pages_show_list` ตัวเลขที่ผูกอยู่คือ Page ID รอบนี้เจอด้วยวิธีนี้

## FACEBOOK_PAGE_KEY

Page token ที่ไม่หมดอายุต้องแตกมาจาก user token แบบอายุยาว ตัวที่อยู่ใน `.env.local` ตอนนี้แตกมาจาก user token อายุสั้นที่ไม่มี `pages_manage_posts` จึงต้องขอใหม่ตามนี้

1. เปิด [Graph API Explorer](https://developers.facebook.com/tools/explorer/) เลือกแอป 1179152811442822
2. ในช่อง Permissions ติ๊ก `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`
3. กด Generate Access Token ตอนหน้ายินยอมให้เลือก Page P The Dev ถ้าหน้าเลือก Page ไม่ขึ้น ให้ลบแอปออกจาก facebook.com > การตั้งค่า > Business Integrations แล้วทำข้อนี้ใหม่
4. คัดลอก user token ที่ได้ (ขึ้นต้นด้วย `EAA`) ตัวนี้อายุราว 1–2 ชั่วโมง
5. แลกเป็น user token อายุยาว:
   ```
   GET https://graph.facebook.com/v26.0/oauth/access_token?grant_type=fb_exchange_token&client_id=<META_APP_ID>&client_secret=<META_APP_SECRET>&fb_exchange_token=<user token จากข้อ 4>
   ```
6. เอา `access_token` ที่ได้ไปขอ Page token:
   ```
   GET https://graph.facebook.com/v26.0/1306590502547307?fields=access_token&access_token=<long-lived user token>
   ```
7. คัดลอก `access_token` จาก response ใส่ `FACEBOOK_PAGE_KEY`

Page token ที่ได้จากข้อ 6 ไม่มีวันหมดอายุ จะใช้ไม่ได้ก็ต่อเมื่อเปลี่ยนรหัสผ่าน Facebook, ถอดสิทธิ์แอป หรือหลุดสถานะแอดมิน Page

ทางเลือก: ใช้ token ของผู้ใช้ระบบ (System user) จาก Business Settings > ผู้ใช้ > ผู้ใช้ระบบ กดเพิ่มสินทรัพย์ P The Dev แล้วกดสร้างโทเค็น เลือกสิทธิ์ชุดเดียวกัน จากนั้นทำต่อจากข้อ 6 โดยไม่ต้องทำข้อ 5

## เช็กว่าใช้ได้

รันที่ root ของโปรเจกต์ บรรทัดแรกโหลดค่าจาก `.env.local` เข้า shell

```bash
set -a; source .env.local; set +a

# Instagram: ต้องได้ "username":"pantong.dev"
curl -G https://graph.instagram.com/v25.0/me \
  --data-urlencode "fields=user_id,username" \
  -H "Authorization: Bearer $INSTAGRAM_KEY"

# Facebook Page: ต้องได้ "name":"P The Dev"
curl -G https://graph.facebook.com/v26.0/me \
  --data-urlencode "fields=id,name" \
  --data-urlencode "access_token=$FACEBOOK_PAGE_KEY"

# สิทธิ์และวันหมดอายุของ Page token
curl -G https://graph.facebook.com/v26.0/debug_token \
  --data-urlencode "input_token=$FACEBOOK_PAGE_KEY" \
  --data-urlencode "access_token=$FACEBOOK_PAGE_KEY"
```

ผลของ `debug_token` ที่ถูกต้อง: `type` เป็น `PAGE`, `scopes` มี `pages_manage_posts` และ `expires_at` เป็น 0 (ไม่หมดอายุ)

## ข้อควรระวัง

- อย่าส่ง token หรือ secret ในแชต ใส่ลง `.env.local` ตรงๆ แล้วบอกให้เช็กแทน
- `app/meta-api.js` ตอนนี้อ่าน `META_PAGE_ID`, `META_PAGE_TOKEN`, `META_IG_USER_ID` และยิง IG ผ่าน graph.facebook.com ต้องแก้ให้อ่านชื่อในเอกสารนี้ และยิง IG ผ่าน graph.instagram.com ก่อนจะโพสต์จากแอปได้
- `META_APP_ID`, `META_APP_SECRET`, `INSTAGRAM_USER_ID` ยังไม่มีใน `.env.local`
- ถ้า `/me/accounts` ได้ค่าว่าง แปลว่าตอนยินยอมไม่ได้เลือก Page หรือ login config ที่ใช้ไม่มี Page ในสินทรัพย์ config เดิม 987897927037967 มีแค่ Instagram กับบัญชีโฆษณา
- แก้ config แล้ว token เก่าไม่เปลี่ยนตาม ต้องออก token ใหม่ทุกครั้งที่เพิ่มสิทธิ์หรือสินทรัพย์
