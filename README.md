# AURUM / STOCK — Mainboard Inventory

แอปจัดการสต็อกเมนบอร์ดสำหรับมือถือและเว็บ พัฒนาด้วย React Native และ Expo โดยเชื่อมต่อกับ Express REST API และฐานข้อมูล MySQL บน Cloud Server

โปรเจกต์ออกแบบให้ดูข้อมูลสินค้าได้ง่าย ค้นหาได้รวดเร็ว และแบ่งสิทธิ์ผู้ใช้งานอย่างชัดเจน ผู้ดูแลระบบสามารถเพิ่ม แก้ไข และลบสินค้า ส่วนผู้ใช้ทั่วไปสามารถเข้าสู่ระบบ ดูรายการ และค้นหาสินค้าได้

## ความสามารถหลัก

- เข้าสู่ระบบด้วย Username และ Password
- Backend ตรวจรหัสผ่านด้วย bcrypt และออก JWT อายุ 8 ชั่วโมง
- เก็บ Session Token ด้วย `expo-secure-store` บนมือถือ
- แสดงรายการสินค้าจาก Cloud MySQL ผ่าน Express API
- ค้นหาจากชื่อสินค้า หมวดหมู่ หรือ SKU พร้อม debounce 300 มิลลิวินาที
- กรองสินค้าที่มีสต็อกต่ำ
- เพิ่มและแก้ไขสินค้า
- ลบสินค้าพร้อมหน้าต่างยืนยันก่อนลบ
- แบ่งสิทธิ์ `admin` และ `user`
- รองรับทั้ง Android, iOS และ Web
- มีสถานะ Loading, Error, Empty และข้อมูลสำรองเมื่อ API ใช้งานไม่ได้

## สิทธิ์ผู้ใช้งาน

| ความสามารถ | Admin | User |
| --- | :---: | :---: |
| Login และดูสินค้า | ✅ | ✅ |
| ค้นหาและกรองสินค้า | ✅ | ✅ |
| เพิ่มสินค้า | ✅ | ❌ |
| แก้ไขสินค้า | ✅ | ❌ |
| ลบสินค้า | ✅ | ❌ |

ทั้งหน้าแอปและ Backend ตรวจสอบสิทธิ์ ผู้ใช้ทั่วไปจึงไม่สามารถเรียก Add, Edit หรือ Delete API ได้ แม้จะส่ง Request โดยตรง

## สถาปัตยกรรมระบบ

```text
React Native / Expo
        │
        │ HTTPS/HTTP + JSON + JWT
        ▼
Express REST API
        │
        │ Parameterized SQL
        ▼
Cloud MySQL Database
```

## เทคโนโลยี

- Expo SDK 57
- React Native 0.86
- Expo Router
- TypeScript
- Express 5
- MySQL2
- JSON Web Token
- bcryptjs
- Expo SecureStore

## โครงสร้างโปรเจกต์

```text
Inventory/
├── assets/                  รูปภาพและทรัพยากรของแอป
├── backend/
│   ├── server.js            Express API, Login, Search และ CRUD
│   ├── scripts/
│   │   └── create-user.js   สร้างบัญชีและบันทึกรหัสผ่านแบบ bcrypt hash
│   ├── .env.example         ตัวอย่าง Environment Variables
│   └── package.json         Backend dependencies
├── database/
│   ├── inventory_database.sql  ไฟล์ Export โครงสร้างฐานข้อมูลและสินค้าตัวอย่าง
│   └── create_users_table.sql  เพิ่มตาราง Login โดยไม่กระทบ products เดิม
├── docs/
│   └── User_Manual_Inventory_6730202581.pdf  คู่มือการติดตั้งและใช้งาน
├── src/
│   ├── app/                 จุดเริ่มต้นของ Expo Router
│   ├── components/          UI เช่น Login, Product Card และ Form
│   ├── data/                URL, fallback data และ session storage
│   ├── hooks/               Authentication และ product data fetching
│   ├── screens/             หน้าหลักของแอป
│   └── types/               TypeScript types
├── products.json            ข้อมูลตัวอย่างสินค้า
└── package.json             Frontend dependencies
```

## การตั้งค่า Frontend

ติดตั้ง Dependencies:

```bash
git clone https://github.com/Kmaichoun/Inventory.git
cd Inventory
npm install
```

สร้างไฟล์ `.env.local` ที่โฟลเดอร์หลัก:

```env
EXPO_PUBLIC_PRODUCTS_URL=http://YOUR_SERVER:3054/api/products
```

สามารถเริ่มจากไฟล์ตัวอย่างด้วย Git Bash:

```bash
cp .env.example .env.local
```

เปิดแอปด้วย Git Bash:

```bash
npx expo start --tunnel
```

จากนั้นสแกน QR Code ด้วย Expo Go หรือกด `w` เพื่อเปิด Web Preview

## การตั้งค่า Backend

```bash
cd backend
npm install
cp .env.example .env
```

กำหนดค่าใน `backend/.env`:

```env
PORT=3054
DB_HOST=localhost
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_PORT=3306
JWT_SECRET=replace_with_a_long_random_secret
```

สร้าง JWT Secret แบบสุ่มได้ด้วย:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

เปิด Backend:

```bash
npm start
```

เมื่อเชื่อมต่อสำเร็จจะแสดง:

```text
API running on port 3054
Connected to MySQL
```

> ห้าม Commit ไฟล์ `.env` หรือรหัสผ่านฐานข้อมูลขึ้น GitHub

## API Endpoints

| Method | Endpoint | สิทธิ์ | รายละเอียด |
| --- | --- | --- | --- |
| `GET` | `/api` | Public | ตรวจสอบว่า API ทำงานอยู่ |
| `POST` | `/api/register` | Public | สมัครบัญชีใหม่ โดยระบบกำหนดสิทธิ์เป็น `user` |
| `POST` | `/api/login` | Public | Login และรับ JWT |
| `GET` | `/api/products?q=&page=1&limit=50` | Login | ดูและค้นหาสินค้า |
| `POST` | `/api/products` | Admin | เพิ่มสินค้า |
| `PUT` | `/api/products/:id` | Admin | แก้ไขสินค้า |
| `DELETE` | `/api/products/:id` | Admin | ลบสินค้า |

Request ที่ต้อง Login ต้องส่ง Header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## รูปแบบตารางที่ Backend ใช้

- `users`: `user_id`, `name`, `username`, `password`, `email`, `role`, `status`, `lastUpdate`
- `products`: `id`, `name`, `category`, `sku`, `price`, `stock`, `stock_text`, `location_count`, `location_text`, `badge_status`, `image_url`, `lastUpdate`

รหัสผ่านในตาราง `users` ต้องเป็น bcrypt hash และค่า `role` ใช้ `admin` หรือ `user`

## Import ฐานข้อมูล

ไฟล์ Export สำหรับส่งงานอยู่ที่ `database/inventory_database.sql` ภายในไฟล์มีตาราง `products`, ตาราง `users` และข้อมูลสินค้าตัวอย่าง 4 รายการ โดยตั้งใจไม่ใส่บัญชีผู้ใช้หรือรหัสผ่านจริง

ใน phpMyAdmin ให้เลือกฐานข้อมูลของแอป จากนั้นเลือก **Import** และเลือกไฟล์ดังกล่าว เมื่อ Import เสร็จแล้วจึงสร้างบัญชีสำหรับทดสอบโดยเก็บรหัสผ่านเป็น bcrypt hash เท่านั้น

ถ้าฐานข้อมูลมีตาราง `products` อยู่แล้ว ให้ Import เฉพาะ `database/create_users_table.sql` เพื่อเพิ่มตาราง Login โดยไม่ลบหรือแก้ไขสินค้าเดิม

## สร้างบัญชี Login อย่างปลอดภัย

อัปโหลดโฟลเดอร์ `backend/scripts` และ `backend/package.json` เวอร์ชันล่าสุดไปยัง `/app` จากนั้นรันใน PuTTY:

```bash
cd /app
npm install
npm run user:create
```

กรอก Full name, Username, Email (เว้นว่างได้), Role และ Password ตามข้อความบนหน้าจอ รหัสผ่านจะแสดงเป็น `*` และถูกแปลงเป็น bcrypt hash ก่อนบันทึกลงตาราง `users` บัญชีใหม่จะมีสถานะ `Active` และระบบจะอัปเดต `lastUpdate` เมื่อข้อมูลเปลี่ยน

ใช้ Role `admin` สำหรับบัญชีที่เพิ่ม แก้ไข และลบสินค้าได้ หรือใช้ `user` สำหรับบัญชีที่ดูและค้นหาสินค้าเท่านั้น ห้ามเพิ่มรหัสผ่านจริงลงในไฟล์ SQL, `.env`, README หรือ GitHub

## User Manual

คู่มือ A4 ภาษาไทยครอบคลุม Installation Guide, Application Navigation และคำอธิบายรายหน้าพร้อมภาพหน้าจอ อยู่ที่ [docs/User_Manual_Inventory_6730202581.pdf](docs/User_Manual_Inventory_6730202581.pdf)

## Deploy Backend บน Local Cloud

อัปโหลด `backend/server.js`, `backend/package.json` และ `backend/package-lock.json` ไปยังโฟลเดอร์ `/app` ด้วย FileZilla จากนั้นเปิด PuTTY และรัน:

```bash
cd /app
npm install --omit=dev
npm start
```

ไฟล์ `.env` ต้องสร้างและเก็บไว้บน Server เท่านั้น

## ตรวจสอบคุณภาพโค้ด

Frontend:

```bash
npm run lint
npx tsc --noEmit
```

Backend:

```bash
cd backend
npm run check
```

## ขอบเขตโปรเจกต์

โปรเจกต์นี้จัดทำเพื่อการศึกษาและสาธิตการเชื่อมต่อ React Native, REST API, Authentication และ Cloud Database
