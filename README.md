# Lhan Gemm Café Log

เว็บนับครั้งที่หลานๆ มาคาเฟ่ ข้อมูลเก็บใน Google Sheets ผ่าน Google Apps Script โฮสต์บน GitHub Pages

## ไฟล์

- `index.html` หน้าเว็บทั้งหมด
- `config.js` ใส่ URL ของ Apps Script ตรงนี้
- `img/` รูปหลาน 35 ตัว
- `apps-script/Code.gs` โค้ดฝั่งหลังบ้านที่วางใน Google Sheet

## ขั้นตอนตั้งค่า (ทำครั้งเดียว)

### 1. สร้างฐานข้อมูลใน Google Sheets
1. เปิด https://sheets.new แล้วตั้งชื่อ เช่น `Lhan Gemm Café Log`
2. เมนู **Extensions > Apps Script**
3. ลบโค้ดเดิม แล้ววางโค้ดจาก `apps-script/Code.gs` กด Save
4. ไปที่ **Project Settings** (รูปเฟือง) > **Script properties** > **Add script property**
   - Property: `ADMIN_KEY`
   - Value: รหัสแอดมินที่คุณตั้งเอง (ยาว เดายาก และไม่ซ้ำกับรหัสอื่นของคุณ)
5. กด **Deploy > New deployment** > เลือกชนิด **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - กด Deploy แล้วอนุญาตสิทธิ์ตามที่ Google ถาม
6. คัดลอก **Web app URL** (ลงท้ายด้วย `/exec`)

> ทุกครั้งที่แก้ `Code.gs` ต้องกด **Deploy > Manage deployments > Edit > New version** ใหม่ URL เดิมจึงจะใช้โค้ดล่าสุด

### 2. ใส่ URL ในเว็บ
เปิด `config.js` แล้ววาง URL ระหว่างเครื่องหมายคำพูด:

```js
window.LGC_API_URL = 'https://script.google.com/macros/s/xxxxxxxx/exec';
```

### 3. ขึ้น GitHub Pages
1. สร้าง repository บน GitHub แล้ว push ไฟล์ในโฟลเดอร์นี้ขึ้นไป
2. Repository > **Settings > Pages** > Source: **Deploy from a branch** > Branch: `main` / `/ (root)`
3. รอสักครู่ จะได้ลิงก์ `https://<ชื่อผู้ใช้>.github.io/<ชื่อ repo>/`

## วิธีใช้งานแอดมิน

เปิดหน้าเว็บด้วยลิงก์ที่ลงท้าย `#admin` เช่น `https://<ชื่อผู้ใช้>.github.io/<repo>/#admin` จะมีปุ่ม "โหมดแอดมิน" ใส่รหัส `ADMIN_KEY` ครั้งเดียว เครื่องนี้จะจำไว้
คนทั่วไปที่เปิดลิงก์ปกติจะไม่เห็นปุ่มนี้ และไม่มีรหัสจึงบันทึกอะไรไม่ได้

## ข้อควรรู้

- ใครมีลิงก์เว็บก็ดูสถิติได้ และอ่านข้อมูลใน Sheet ผ่าน URL ของ Apps Script ได้ อย่าใส่ข้อมูลส่วนตัวมากเกินจำเป็น (วันเกิดและชื่อผู้ปกครองจะเป็นสาธารณะ)
- ข้อมูลอัปเดตทุก 30 วินาที และทันทีหลังบันทึก
- ถ้า `config.js` ว่าง เว็บจะทำงานโหมดในเครื่อง เก็บข้อมูลไว้ในเบราว์เซอร์นั้นเท่านั้น
- แก้ข้อมูลตรงๆ ใน Google Sheet ได้ (แท็บ `visits` และ `lhans`) หน้าเว็บจะอ่านตามนั้น
