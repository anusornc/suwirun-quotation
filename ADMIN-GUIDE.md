# 📚 คู่มือ Admin - ระบบขอใบเสนอราคา

## 📊 การตั้งค่า Google Sheets

### ขั้นตอนที่ 1: สร้าง Google Sheets

1. ไปที่ [Google Sheets](https://sheets.google.com)
2. สร้าง Spreadsheet ใหม่ ตั้งชื่อว่า "Suwirun Quotation Data"
3. สร้าง 3 Sheets ตามโครงสร้างด้านล่าง

---

### Sheet 1: Collections

| Column | ชื่อ | ตัวอย่าง | คำอธิบาย |
|--------|------|---------|---------|
| A | id | authentic | รหัส Collection (ภาษาอังกฤษ ไม่มีเว้นวรรค) |
| B | name | Authentic Collection | ชื่อ Collection |
| C | description | ชาคุณภาพพรีเมียม | คำอธิบาย |
| D | pack_size | 100TB | ขนาดบรรจุต่อห่อ |
| E | pack_price | 280 | ราคาต่อห่อ (ตัวเลขอย่างเดียว) |
| F | carton_size | 6 packs x 100TB = 600TB | ขนาดต่อลัง |

**ตัวอย่างข้อมูล:**
```
id          | name                  | description                | pack_size | pack_price | carton_size
authentic   | Authentic Collection  | ชาคุณภาพพรีเมียม          | 100TB     | 280        | 6 packs x 100TB = 600TB
premium     | Premium Collection    | ชาพรีเมียมระดับสูง        | 50TB      | 200        | 4 packs x 50TB = 200TB
```

---

### Sheet 2: Products

| Column | ชื่อ | ตัวอย่าง | คำอธิบาย |
|--------|------|---------|---------|
| A | id | 1 | รหัสสินค้า (ตัวเลข) |
| B | name | Earlgrey Tea | ชื่อสินค้า (อังกฤษ) |
| C | name_th | ชาเอิร์ลเกรย์ | ชื่อสินค้า (ไทย) |
| D | size | 2g | ขนาดต่อซอง |
| E | price | 2.80 | ราคาต่อซอง |
| F | collection_id | authentic | รหัส Collection ที่สินค้าอยู่ |
| G | color | #2D5A3D | สีของถุงชา (Hex code) |
| H | image_url | https://... | URL รูปสินค้า (ถ้ามี) |

**ตัวอย่างข้อมูล:**
```
id | name                    | name_th              | size | price | collection_id | color   | image_url
1  | Earlgrey Tea            | ชาเอิร์ลเกรย์         | 2g   | 2.80  | authentic     | #2D5A3D | 
2  | English Breakfast Tea   | ชาอิงลิชเบรคฟาสต์     | 2g   | 2.80  | authentic     | #8B4513 |
3  | Green Tea Honey Lemon   | ชาเขียวน้ำผึ้งมะนาว   | 2g   | 2.80  | authentic     | #9ACD32 |
```

---

### Sheet 3: Sales

| Column | ชื่อ | ตัวอย่าง | คำอธิบาย |
|--------|------|---------|---------|
| A | code | S001 | รหัสเซลล์ |
| B | name | รดาดาว รุ่งโรจน์ | ชื่อเซลล์ |
| C | phone | 081-7814925 | เบอร์โทร |
| D | email | rada@suwirun.com | อีเมล (optional) |

**ตัวอย่างข้อมูล:**
```
code | name                      | phone        | email
S001 | รดาดาว รุ่งโรจน์ชำนาญกิจ    | 081-7814925  | rada@suwirun.com
S002 | สมชาย ใจดี                 | 089-1234567  | somchai@suwirun.com
S003 | วิภา สุขสันต์               | 086-9876543  | wipa@suwirun.com
```

---

### ขั้นตอนที่ 2: Publish Google Sheets

1. เปิด Google Sheets ที่สร้าง
2. ไปที่ **File → Share → Publish to web**
3. สำหรับแต่ละ Sheet:
   - เลือก Sheet ที่ต้องการ (Collections, Products, Sales)
   - เลือก Format: **Comma-separated values (.csv)**
   - คลิก **Publish**
   - **Copy URL ที่ได้**

4. จะได้ URL ประมาณนี้:
```
https://docs.google.com/spreadsheets/d/e/2PACX-xxxxx/pub?gid=0&single=true&output=csv
```

---

### ขั้นตอนที่ 3: ตั้งค่า Environment Variables บน Vercel

1. ไปที่ Vercel Dashboard → Project Settings → Environment Variables
2. เพิ่ม Variables ดังนี้:

| Name | Value |
|------|-------|
| `VITE_SHEET_COLLECTIONS` | URL ของ Collections Sheet |
| `VITE_SHEET_PRODUCTS` | URL ของ Products Sheet |
| `VITE_SHEET_SALES` | URL ของ Sales Sheet |

3. คลิก **Save**
4. **Redeploy** โปรเจค

---

## 🖼️ การจัดการรูปภาพ

### วิธีที่ 1: Google Drive (แนะนำ)

1. อัปโหลดรูปสินค้าไปที่ Google Drive
2. คลิกขวาที่รูป → **Share** → **Anyone with the link can view**
3. Copy link ที่ได้ เช่น:
   ```
   https://drive.google.com/file/d/ABC123xyz/view?usp=sharing
   ```
4. นำ URL ไปใส่ในคอลัมน์ `image_url` ใน Products Sheet

> 💡 ระบบจะแปลง URL ให้อัตโนมัติ

### วิธีที่ 2: GitHub (สำหรับ Developer)

1. อัปโหลดรูปไปที่ GitHub repository
2. ใช้ raw URL เช่น:
   ```
   https://raw.githubusercontent.com/username/repo/main/images/tea1.jpg
   ```

### วิธีที่ 3: Cloudinary (ฟรี 25GB)

1. สมัคร [Cloudinary](https://cloudinary.com)
2. อัปโหลดรูป
3. Copy URL มาใช้

---

## ➕ การเพิ่ม Collection ใหม่

### ตัวอย่าง: เพิ่ม "Herbal Collection"

1. **เพิ่มข้อมูลใน Collections Sheet:**
```
id      | name               | description         | pack_size | pack_price | carton_size
herbal  | Herbal Collection  | ชาสมุนไพรธรรมชาติ    | 80TB      | 250        | 5 packs x 80TB = 400TB
```

2. **เพิ่มสินค้าใน Products Sheet:**
```
id  | name              | name_th         | size | price | collection_id | color   | image_url
11  | Chamomile Tea     | ชาคาโมมายล์       | 2g   | 3.00  | herbal        | #FFD700 |
12  | Peppermint Tea    | ชาเปปเปอร์มินต์    | 2g   | 3.00  | herbal        | #98FB98 |
13  | Lemongrass Tea    | ชาตะไคร้          | 2g   | 2.50  | herbal        | #ADFF2F |
```

3. **รอ 5 นาที** แล้วรีเฟรช Web App - Collection ใหม่จะปรากฏ!

---

## 👥 การเพิ่มเซลล์ใหม่

เพิ่มข้อมูลใน Sales Sheet:
```
code | name           | phone        | email
S004 | ชื่อเซลล์ใหม่   | 099-xxx-xxxx | email@suwirun.com
```

---

## ⚠️ หมายเหตุสำคัญ

1. **อย่าเปลี่ยนชื่อ Column** ในแถวแรก (header) เพราะระบบใช้ชื่อเหล่านี้ในการอ่านข้อมูล

2. **รหัส Collection (id)** ต้องเป็นภาษาอังกฤษ ไม่มีเว้นวรรค เช่น:
   - ✅ `authentic`, `premium`, `herbal`
   - ❌ `Authentic Collection`, `ชาดั้งเดิม`

3. **ราคา (price, pack_price)** ใส่ตัวเลขอย่างเดียว:
   - ✅ `2.80`, `280`
   - ❌ `2.80 บาท`, `฿280`

4. **สี (color)** ใส่ Hex code:
   - ✅ `#2D5A3D`, `#FF5733`
   - ❌ `green`, `สีเขียว`

5. หลังแก้ไขข้อมูล **รอประมาณ 5 นาที** ให้ Google Sheets update cache

---

## 🔄 การ Update ข้อมูล

เมื่อแก้ไขข้อมูลใน Google Sheets:
1. แก้ไขข้อมูลใน Sheets ตามปกติ
2. รอ 5 นาที (Google Sheets cache)
3. รีเฟรชหน้า Web App
4. ข้อมูลจะอัปเดตอัตโนมัติ!

---

## 🆘 แก้ปัญหา

### ข้อมูลไม่ขึ้น
- ตรวจสอบว่า Publish to web ถูกต้อง
- ตรวจสอบ URL ใน Environment Variables
- รอ 5 นาทีแล้วลองใหม่

### รูปไม่ขึ้น
- ตรวจสอบว่ารูปเป็น Public (Anyone can view)
- ตรวจสอบ URL ถูกต้อง
- ลองใช้ URL ตรงใน browser ดูก่อน

### ค้นหาเซลล์ไม่เจอ
- ตรวจสอบรหัสเซลล์ตรงกับใน Sheets
- รหัสเซลล์ไม่ case-sensitive (S001 = s001)

---

## 📞 ติดต่อ

หากมีปัญหาหรือต้องการความช่วยเหลือ ติดต่อ IT Support
