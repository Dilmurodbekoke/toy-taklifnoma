# To'y taklifnomasi yaratish sayti

Har kim kirib o'z taklifnomasini yaratadi va havolani mehmonlarga yuboradi.

## Imkoniyatlar
- Qadamma-qadam yaratish (6 qadam, telefonga moslangan): Marosim, Ism va sana, Manzil, Dizayn, Matn, Tayyor. Pastga uzoq tushish yo'q, pastda "Orqaga / Keyingi" tugmalari.
- 11 xil marosim: to'y, nikoh to'yi, fotiha to'yi, unashtiruv, sunnat to'y, beshik to'y, tug'ilgan kun (yoshi bilan), yubiley, kumush to'y, oltin to'y va "Boshqa": nomini o'zi yozadi (masalan, Kelin salom), ikki kishi yoki bir kishi uchun.
- Har qanday turda marosim nomini qo'lda o'zgartirsa bo'ladi.
- Ismlar, sana va vaqt, to'yxona, manzil, xarita havolasi (Yandex, Google, 2GIS), telefon, javob keladigan Telegram. O'tib ketgan sana kiritilsa so'raydi.
- Taklif matni (bo'sh qolsa turga mos matn o'zi yoziladi), ota-onalar ismi, dastur (8 qatorgacha).
- 10 ta tayyor dizayn: Oltin bog', Tungi osmon, Atirgul, Zumrad naqsh, Samarqand, Suzani, Bahor, Shahzoda (sunnat to'y uchun), Bayram (tug'ilgan kun uchun), Oq minimal. Hammasi SVG bilan chizilgan.
- Galereyadan o'z rasmini qo'yish (telefonda kichraytiriladi).
- Harakatli effektlar: gul barglari, oltin uchqunlar, yulduzlar, qor.
- "Ko'rish" tugmasi: telefonda to'liq ekranda ko'rinish, kompyuterda o'ng tomonda jonli telefon ko'rinishi.
- Ulashish: Telegram, WhatsApp, havola nusxasi, QR kod, QR kodli taklifnoma rasmi (1080x1350), har mehmonga ismi bilan havola.
- Qog'oz taklifnoma: A5 varaq (1 ta), A4 varaqqa 4 ta (kesish chiziqlari bilan), yoki 300 dpi rasm. Chop etish oynasida "PDF sifatida saqlash" bilan PDF bo'ladi. QR kodni qo'yish yoki olib tashlash mumkin.
- Mehmon sahifasi: ochiladigan konvert, ism bilan murojaat, sanoq, dastur, xarita, kalendarga qo'shish, Telegram orqali javob.
- Pastda "O'z taklifnomangizni bepul yarating" tugmasi va muallif @Dilmurodbekoke.

## Ikki xil ishlash
1. **GitHub Pages (serversiz):** ma'lumot havolaning ichiga siqib yoziladi (~400 belgi). Rasm havolaga sig'maydi, shuning uchun mehmon tanlangan tayyor dizaynni ko'radi; rasm esa QR kodli taklifnoma rasmiga qo'shiladi.
2. **server.py bilan (VPS):** `python3 server.py --port 8090`. Havola qisqa bo'ladi (`/t/ab12cd34`) va yuklangan rasm mehmonlarga ham ko'rinadi. Muallif o'zgartirsa, havola o'zgarmaydi. Ma'lumotlar `taklifnomalar.db`, rasmlar `rasmlar/` papkasida.

Fayllar: index.html, app.js, art.js, style.css, qrcode.js (MIT, Kazuhiko Arase), server.py.
