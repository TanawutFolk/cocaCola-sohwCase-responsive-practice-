# Coca-Cola Promo Site (React + TypeScript + Vite + Tailwind)

เว็บตัวอย่างโชว์เคส Coca‑Cola พัฒนาด้วย React + TypeScript, ใช้ Vite สำหรับ dev/build และ Tailwind CSS v4

## วิธีรันถ้าอยากเล่น

ต้องมี

- Node.js 18 ขึ้นไป (แนะนำ 18 หรือ 20)
- npm (มากับ Node อยู่แล้ว)

ติดตั้งและรัน (Windows CMD):

```cmd
npm install
npm run dev
```

เปิดเบราว์เซอร์ไปที่ URL ที่แสดง (เช่น http://localhost:5173)

## สร้าง build สำหรับ deploy

```cmd
npm run build
npm run preview
```

## ไฟล์สำคัญ

- `src/App.tsx` หน้าเว็บหลัก (Hero, เรื่องราว, การ์ดสินค้า)
- `src/index.css` ใช้ Tailwind v4 (รูปแบบ import ใหม่)
- `tailwind.config.js` ระบุ content ให้ครอบคลุม `./index.html` และ `./src/**/*.{js,ts,jsx,tsx}`
- `postcss.config.cjs` ใช้ปลั๊กอิน `@tailwindcss/postcss` + `autoprefixer`

## การใช้งานรูปภาพ (สำคัญ)

คุณมี 2 ทางเลือก:

1. วางรูปใต้ `public/` แล้วอ้างด้วย path ตรง (ไม่ต้อง import)

- วาง `public/img/Coke-Can.png`
- ใช้ใน JSX: `<img src="/img/Coke-Can.png" alt="Coca-Cola" />`

2. วางรูปใต้ `src/assets/` แล้ว import มาใช้ (ถูกบันเดิล/แฮชไฟล์อัตโนมัติ)

- วาง `src/assets/img/Classic.png`
- ใช้ใน JSX:

```tsx
import classicImg from "./assets/img/Classic.png";
<img src={classicImg} alt="Coca-Cola Classic" />;
```

หมายเหตุ: ตัวพิมพ์ใหญ่/เล็ก และนามสกุลต้องตรงกับไฟล์จริง เช่น `Classic.png` ไม่ใช่ `classic.jpg`

## ตั้งค่า Tailwind CSS v4 แบบย่อ

- `src/index.css`:

```css
@import "tailwindcss";
@layer base {
  html,
  body,
  #root {
    height: 100%;
  }
  body {
    font-family: "Poppins", system-ui, -apple-system, Segoe UI, Roboto,
      Helvetica, Arial;
  }
}
```

- `postcss.config.cjs`:

```js
module.exports = {
  plugins: [require("@tailwindcss/postcss"), require("autoprefixer")],
};
```

- `tailwind.config.js`:

```js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

## ลิขสิทธิ์รูปภาพ

รูปที่ใช้เป็นรูปที่มีลิขสิทธ์ของ Coca-cola

---

Made with React + Vite + Tailwind
