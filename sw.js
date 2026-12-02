// ตัวช่วยเล็กๆ ให้มือถือยอมรับว่าเป็นแอปที่ติดตั้งได้ (ไม่ได้เก็บข้อมูลใดๆ)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* ปล่อยผ่านตามปกติ */ });
