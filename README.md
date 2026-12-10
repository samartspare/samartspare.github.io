# เบิกอุปกรณ์ Spare (หน้าแอป ทางที่ 4)

หน้าแอปแบบเว็บแยก วางบน GitHub Pages คุยกับ Apps Script API (โฟลเดอร์ `api/`) ผ่าน JSON

- `config.js` ใส่ลิงก์ `/exec` ของ API
- `index.html` หน้าแอปทั้งหมด (หน้าตาและฟีเจอร์เดียวกับแอปเดิม + สแกนกล้องสด)
- `sw.js`, `manifest.webmanifest`, `icon-*.png` ทำให้ติดตั้งเป็นแอปบนมือถือได้
- `zxing.min.js` ตัวอ่านบาร์โค้ด (@zxing/library 0.21.3, Apache-2.0 ดู `zxing-LICENSE.txt`)

ลิงก์ API ไม่ใช่ความลับ ทุกคำสั่งต้อง login ก่อน (ยกเว้น login เอง)
แก้ไฟล์แล้วอยากให้มือถือเห็นของใหม่ทันที ให้เปลี่ยน `spare-v1` ใน `sw.js` เป็น `spare-v2`
