# 🍵 ระบบขอใบเสนอราคา - สุวิรุฬห์ ชาไทย

ระบบขอใบเสนอราคาสำหรับพนักงานขาย บริษัท สุวิรุฬห์ ชาไทย จำกัด

## ✨ Features

- ✅ เลือก Collection สินค้า (ดึงจาก Google Sheets)
- ✅ แสดงรูปสินค้าใน Collection
- ✅ กรอกข้อมูลลูกค้า
- ✅ กำหนดส่วนลดได้
- ✅ ค้นหาข้อมูลเซลล์จากรหัส
- ✅ สร้างเลขที่ใบเสนอราคาอัตโนมัติ
- ✅ Preview และดาวน์โหลด PDF

## 🚀 Quick Deploy to Vercel

### ขั้นตอนที่ 1: Fork หรือ Clone โปรเจค

```bash
git clone https://github.com/YOUR_USERNAME/suwirun-quotation.git
cd suwirun-quotation
```

### ขั้นตอนที่ 2: Deploy บน Vercel

1. ไปที่ [vercel.com](https://vercel.com) และ Login ด้วย GitHub
2. คลิก "New Project"
3. Import repository ที่ clone มา
4. คลิก "Deploy"

### ขั้นตอนที่ 3: ตั้งค่า Google Sheets (ดูคู่มือ ADMIN-GUIDE.md)

## 💻 Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
suwirun-quotation/
├── src/
│   ├── App.jsx              # Main app
│   ├── main.jsx             # Entry point
│   ├── index.css            # Styles
│   ├── components/
│   │   ├── TeaBagIcon.jsx   # Tea bag component
│   │   ├── ProductTable.jsx # Product table
│   │   └── QuotationPreview.jsx # PDF preview
│   ├── services/
│   │   ├── googleSheets.js  # Data fetching
│   │   └── pdfGenerator.js  # PDF generation
│   └── utils/
│       └── formatters.js    # Utility functions
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── vercel.json
├── .env.example
├── README.md
└── ADMIN-GUIDE.md           # คู่มือ Admin
```

## 🔧 Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SHEET_COLLECTIONS` | URL ของ Collections Sheet (CSV) |
| `VITE_SHEET_PRODUCTS` | URL ของ Products Sheet (CSV) |
| `VITE_SHEET_SALES` | URL ของ Sales Sheet (CSV) |

## 📝 License

© 2568 บริษัท สุวิรุฬห์ ชาไทย จำกัด
