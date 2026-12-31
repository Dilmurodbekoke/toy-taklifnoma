# To'y taklifnomasi yaratish sayti

Har kim kirib o'z taklifnomasini yaratadi va havolani mehmonlarga yuboradi.

## Imkoniyatlar
- Marosim turi: to'y, nikoh to'yi, fotiha to'yi, unashtiruv.
- Ismlar, sana va vaqt, to'yxona, manzil, xarita havolasi (Yandex, Google, 2GIS), telefon, javob keladigan Telegram.
- Taklif matni, ota-onalar ismi, to'y dasturi (8 qatorgacha).
- 6 ta tayyor dizayn: Oltin bog', Tungi osmon, Atirgul, Zumrad naqsh, Samarqand, Oq minimal. Hammasi SVG bilan chizilgan, tashqi rasm yo'q.
- Galereyadan o'z rasmini qo'yish (telefonda kichraytiriladi).
- Harakatli effektlar: gul barglari, oltin uchqunlar, yulduzlar, qor.
- O'ng tomonda jonli ko'rinish (telefon ekranida).
- Ulashish: havola, Telegram, WhatsApp, QR kod, QR kodli taklifnoma rasmi (1080x1350), har mehmonga ismi bilan havola.
- Mehmon sahifasi: ochiladigan konvert, ism bilan murojaat, sanoq, dastur, xarita, kalendarga qo'shish, Telegram orqali javob.
- Pastda "O'z taklifnomangizni bepul yarating" tugmasi va muallif @Dilmurodbekoke.

## Ikki xil ishlash
1. **GitHub Pages (serversiz):** ma'lumot havolaning ichiga siqib yoziladi (~400 belgi). Rasm havolaga sig'maydi, shuning uchun mehmon tanlangan tayyor dizaynni ko'radi; rasm esa QR kodli taklifnoma rasmiga qo'shiladi.
2. **server.py bilan (VPS):** `python3 server.py --port 8090`. Havola qisqa bo'ladi (`/t/ab12cd34`) va yuklangan rasm mehmonlarga ham ko'rinadi. Muallif o'zgartirsa, havola o'zgarmaydi. Ma'lumotlar `taklifnomalar.db`, rasmlar `rasmlar/` papkasida.

Fayllar: index.html, app.js, art.js, style.css, qrcode.js (MIT, Kazuhiko Arase), server.py.
