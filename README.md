# Mahorat School — React

React 19 va Vite asosidagi yetti sahifali loyiha. `src/pages` ichida JSX sahifalari, `src/styles` ichida dizayn, `src/behaviors` ichida mavjud menyu, slider, tillar va admin boshqaruvi joylashgan. Interaksiyalar React sahifani ulaganidan keyin ishga tushadi. Navigatsiya mavjud `.html` manzillari orqali ishlaydi.

## Ishga tushirish

`npm ci`, keyin `npm run dev`.

## Production

`npm run build` sahifalarni React orqali oldindan render qiladi va `dist` papkasiga tayyor saytni chiqaradi. `npm run preview` orqali natijani tekshirish mumkin. Vercel uchun konfiguratsiya kiritilgan.

11 ta surat WebP formatida saqlangan. Birinchi surat ustuvor yuklanadi, qolgan suratlar lazy-loading orqali ochiladi. Majburiy loading kutishi olib tashlangan.

UZ/RU/EN tillari mavjud. Ruscha va inglizcha uzun matnlar avtomatik tarjimadan tayyorlangan, muharrir tekshiruvi kerak. Admin panelning avvalgi localStorage imkoniyatlari saqlangan. Bu panel server autentifikatsiyasi yoki barcha qurilmalar uchun umumiy ma’lumot bazasiga ega emas.

Sahifalar React JSX’ga o‘tkazilgan. Avvalgi interaktiv boshqaruv funksiyalari alohida modullarda qayta ishlatilgan. HTML fayllari build kirish nuqtalari va oldindan render qilingan kontent vazifasini bajaradi.
