# Lhan Gemm Café Log

เว็บนับครั้งที่หลานๆ มาคาเฟ่ โฮสต์บน Vercel (ดึงโค้ดจาก GitHub) เป็นเว็บสแตติก ไม่ต้องมีเซิร์ฟเวอร์

## ไฟล์

| ไฟล์ | ใช้ทำอะไร |
|---|---|
| `index.html` | หน้าเว็บทั้งหมด |
| `data/visits.csv` | ประวัติการมาคาเฟ่ (แก้ได้ตรงๆ) |
| `data/lhans.csv` | วันเกิดและผู้ปกครองของหลาน (แก้ได้ตรงๆ) |
| `data/roster.csv` | หลานตัวใหม่ที่เพิ่มเข้ามา (ตัวที่ 36 ขึ้นไป) |
| `config.js` | ใส่ URL ของ Google Apps Script ถ้าอยากบันทึกจากหน้าเว็บ (ไม่บังคับ) |
| `apps-script/Code.gs` | โค้ดหลังบ้านของ Google Sheet (ไม่บังคับ) |
| `img/` | รูปหลาน 35 ตัว |
| `vercel.json` | ให้ไฟล์ใน `data/` อัปเดตทันที ไม่ค้างแคช |

## วิธีแก้ข้อมูล (เลือกทางไหนก็ได้ ใช้ผสมกันได้)

### ทาง 1: แก้ไฟล์ CSV (ง่ายที่สุด ไม่ต้องตั้งค่าอะไรเพิ่ม)

`data/visits.csv` หนึ่งบรรทัดต่อหนึ่งวัน ชื่อหลานคั่นด้วย `;` (ใส่เลข 1-35 แทนชื่อก็ได้):

```csv
date,lhans
2026-12-20,King Man; ToMaFox
2026-12-13,"Babii; Jaidee; Lume"
```

`data/lhans.csv` ชื่อ วันเกิด ผู้ปกครอง:

```csv
name,birthday,guardian
King Man,5 พ.ค.,ชื่อผู้ปกครอง
```

- วันที่ต้องเขียนแบบ `ปี-เดือน-วัน` เช่น `2026-12-22`
- ชื่อหลานสะกดตามที่ขึ้นบนเว็บ ตัวพิมพ์เล็กใหญ่ไม่สำคัญ ถ้าสะกดผิด เว็บจะข้ามชื่อนั้น (ดูข้อความเตือนใน Console ของเบราว์เซอร์)
- แก้ได้ในเว็บ GitHub เลย: เปิดไฟล์ แล้วกดรูปดินสอ แก้ แล้ว Commit ภายใน 1 นาที Vercel จะ deploy ให้เอง
- เปิดใน Excel หรือ Google Sheets แล้ว Save as CSV (UTF-8) ก็ได้

#### เพิ่มหลานตัวใหม่ด้วย CSV

เพิ่มบรรทัดใน `data/roster.csv` (รหัสเริ่มที่ 36 และห้ามซ้ำ) แล้วใส่รูปในโฟลเดอร์ `img/` ชื่อ `p36.png` (ตามรหัส) ถ้ายังไม่มีรูป เว็บจะแสดงวงกลมสีกับตัวอักษรแรกของชื่อไปก่อน

```csv
id,name,color
36,ชื่อหลานใหม่,#8fd0ff
```

หลังจากเพิ่มแล้ว ใช้ชื่อนั้นใน `visits.csv` และ `lhans.csv` ได้เลย

### ทาง 2: Google Sheet + บันทึกจากหน้าเว็บ

ทำตามขั้นตอนด้านล่าง "ตั้งค่า Google Sheet" แล้วเปิดเว็บที่ลิงก์ลงท้าย `#admin` ใส่รหัสแอดมินครั้งเดียว จะมีโหมดเลือกวันที่และแตะหลานที่มาแล้วกดบันทึก รายการที่บันทึกจากหน้าเว็บอยู่ใน Sheet ส่วนรายการจาก CSV จะลบจากหน้าเว็บไม่ได้ ต้องแก้ใน CSV

ในโหมดแอดมินทำได้:
- **เลือกหลานที่มา:** แตะการ์ดหลานตามลำดับที่ต้องการ แล้วกดบันทึก
- **แก้หรือลบรายการเก่า:** ในกล่อง "จัดการรายการที่บันทึกไว้" กด "แก้ไข" (แล้วเปลี่ยนวันที่หรือหลานที่มา) หรือกด "ลบ" (กด 2 ครั้งเพื่อยืนยัน)
- **เพิ่มหลานใหม่:** ใส่ชื่อ เลือกสี แล้วกด "เพิ่มหลาน" ได้รหัสถัดไปอัตโนมัติ (ดูในแท็บ `roster` ของ Sheet) หลานที่เพิ่มจากหน้าเว็บลบได้ในหน้าโปรไฟล์ หลานเดิม 35 ตัวลบไม่ได้
- **แก้วันเกิดและผู้ปกครอง:** แตะปุ่มดินสอ ✎ มุมการ์ดหลาน (หรือแตะการ์ดตอนอยู่นอกโหมดเลือก) แล้วแก้ในหน้าต่างโปรไฟล์ กด "บันทึกข้อมูล"

### ทาง 3: แก้ใน Google Sheet โดยตรง

หลังตั้งค่าทาง 2 เปิดแท็บ `visits` และ `lhans` ใน Sheet แล้วแก้ได้เลย หน้าเว็บอัปเดตทุก 30 วินาที

## ขึ้นเว็บด้วย GitHub + Vercel

1. สร้าง repository ใหม่บน GitHub (เช่น `lhan-gemm-cafe-log`)
2. ในโฟลเดอร์นี้รัน:
   ```
   git init
   git add .
   git commit -m "Lhan Gemm Cafe Log"
   git branch -M main
   git remote add origin https://github.com/<ชื่อผู้ใช้>/<ชื่อ repo>.git
   git push -u origin main
   ```
3. เข้า https://vercel.com/new แล้ว Import repository นี้ ไม่ต้องตั้งค่าอะไร (Framework Preset: Other) กด Deploy
4. จากนี้ทุกครั้งที่ push หรือ commit ใน GitHub Vercel จะ deploy ใหม่เอง

## ตั้งค่า Google Sheet (ไม่บังคับ ใช้ถ้าอยากบันทึกจากหน้าเว็บ)

1. เปิด https://sheets.new ตั้งชื่ออะไรก็ได้ แล้วตั้ง **File > Settings > Time zone** เป็น Bangkok
2. **Extensions > Apps Script** ลบโค้ดเดิม วางโค้ดจาก `apps-script/Code.gs` แล้ว Save
3. **Project Settings > Script properties** เพิ่ม `ADMIN_KEY` ค่าคือรหัสแอดมินที่คุณตั้งเอง
4. **Deploy > New deployment > Web app** (Execute as: Me, Who has access: Anyone) แล้วคัดลอก URL ที่ลงท้าย `/exec`
5. วาง URL ใน `config.js` แล้ว push ขึ้น GitHub
6. แก้ `Code.gs` ภายหลัง (หรือรับโค้ดใหม่จากโปรเจกต์นี้): วางทับ แล้ว Deploy > Manage deployments > Edit > Version: New version > Deploy

## ข้อควรรู้

- ข้อมูลทั้งหมด (CSV และ Sheet) เป็นสาธารณะ ใครเปิดลิงก์ก็อ่านได้ ใส่เฉพาะที่ยอมให้คนเห็น เช่น วันเกิดและชื่อผู้ปกครอง
- ถ้าไม่ได้ตั้งค่า `config.js` เว็บบน Vercel จะเป็นแบบอ่านอย่างเดียวจาก CSV และไม่มีโหมดแอดมิน
- เปิด `index.html` ในเครื่องหรือที่ localhost จะมีโหมดแอดมินที่เก็บข้อมูลไว้ในเบราว์เซอร์นั้นเท่านั้น ใช้ลองดูหน้าตา

## อัปเดต Apps Script จากเครื่อง (ไม่ต้องก๊อปวางเอง)

หน้าเว็บแก้โค้ดฝั่ง Google เองไม่ได้ (เพื่อความปลอดภัย) แต่ใช้ `clasp` ส่งโค้ดจากเครื่องขึ้นไปได้ด้วยคำสั่งเดียว

ตั้งค่าครั้งแรก:
1. เปิด https://script.google.com/home/usersettings แล้วเปิด **Google Apps Script API**
2. `npm run script:login` (เปิดเบราว์เซอร์ให้อนุญาต)
3. คัดลอก `apps-script/.clasp.json.example` เป็น `apps-script/.clasp.json` แล้วใส่ Script ID (ใน Apps Script: Project Settings > IDs > Script ID)

ทุกครั้งที่แก้ `apps-script/Code.gs`:
- `npm run script:push` ส่งโค้ดขึ้นไป แล้ว Deploy > Manage deployments > Edit > New version หนึ่งครั้ง
- หรือส่ง + deploy เป็นเวอร์ชันใหม่บน URL เดิมเลย: `npm run script:deploy --id=DEPLOYMENT_ID` (Deployment ID ดูได้ใน Manage deployments)
