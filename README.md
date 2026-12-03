# HEMIS Oliy Ta'lim Axborot Tizimi (Kengaytirilgan Milliy Prototip)

Ushbu loyiha O'zbekiston Respublikasidagi barcha oliy ta'lim muassasalarida qo'llaniladigan rasmiy **HEMIS** axborot tizimining to'liq iyerarxik rollar tizimi va eng yangi modullarini qamrab olgan professional o'quv dasturidir.

---

## 🔐 Rollarga Kirish va Xavfsizlik Tizimi

Saytga kirganda haqiqiy HEMIS avtorizatsiya oynasi ochiladi. Har bir foydalanuvchi faqat o'z shaxsiy kabinetiga kira oladi:
* **Talaba** o'qituvchining baholash va topshiriq tuzishiga aralasha olmaydi.
* **O'qituvchi** talabaning profiliga kirmaydi, faqat o'z fanlari bo'yicha topshiriq beradi va ularni baholaydi.
* **O'quv bo'limi** — dars jadvalini shakllantiruvchi yagona vakolatli xodim.
* **Kafedra mudiri** — o'qituvchilar dars yuklamasi va fanlar sifatini nazorat qiladi.
* **Dekan muovini** — talabalar davomati (NB) va ma'lumotnoma (spravka) arizalarini ko'rib chiqib tasdiqlaydi.
* **Dekan** — fakultet bo'yicha umumiy reyting, davomat va tahliliy hisobotlarni kuzatadi.

---

## 👥 Tizimdagi 6 ta Asosiy Rol

| № | Rol | Login | Parol | Asosiy vakolatlari |
|---|-----|-------|-------|--------------------|
| 1 | **🎓 Talaba** | `talaba` | `12345` | Dars jadvali, topshiriq topshirish, Reyting daftarchasi, Davomat (NB), Dekanatga ariza/spravka yuborish. |
| 2 | **👨‍🏫 O'qituvchi** | `oqituvchi` | `12345` | O'z dars jadvali, yangi topshiriqlar e'lon qilish, talaba javoblarini tekshirib ball (0–100) va taqriz qo'yish. |
| 3 | **🏛️ O'quv bo'limi (Dispetcher)** | `oquv_bolimi` | `12345` | Dars jadvalini tuzish, tahrirlash, guruhlarga auditoriya biriktirish, o'quv rejasini tasdiqlash. |
| 4 | **🏢 Kafedra mudiri** | `kafedra` | `12345` | Kafedra o'qituvchilari ro'yxati, yillik o'quv yuklamasi (soatlarda) va kafedra fanlari monitoringi. |
| 5 | **⚖️ Dekan muovini** | `zam_dekan` | `12345` | Fakultet davomati nazorati (74 soatlik NB xavfi), talabalarning sababli ariza va spravkalarini tasdiqlash. |
| 6 | **👑 Fakultet Dekani** | `dekan` | `12345` | Fakultet umumiy boshqaruv paneli (Dashboard), o'zlashtirish foizi, guruhlar reytingi. |

> 💡 *Tezkor sinov uchun Login oynasida har bir rol uchun alohida 1-marta bosiladigan tezkor kirish tugmalari mavjud.*

---

## 🚀 Eng So'nggi Yangi Funksiyalar

1. **⏱️ Elektron Davomat va Qoldirilgan soatlar (NB) nazorati:**
   - O'zbekiston OTMlaridagi 74 soatlik me'yor asosida monitoring qilinadi.
   - Fanlar kesimida jami darslar, qatnashgan soatlar, sababli va sababsiz NB soatlari aniq ko'rsatiladi.

2. **📄 Elektron arizalar va Tibbiy ma'lumotnomalar (Spravka):**
   - Talaba dars qoldirgan kunlari uchun sababli deb hisoblanishi uchun Dekanatga ariza va spravka yuboradi.
   - Dekan muovini (Zam dekan) ushbu arizani ko'rib chiqib, **“Tasdiqlash (Sababli)”** tugmasi orqali qabul qiladi.

3. **⏰ Topshiriqlar uchun avtomatlashtirilgan muddat nazorati:**
   - Muddat o'tgan topshiriqlarda tizim javob qabul qilishni to'xtatadi va tugma bloklanadi (`disabled`).

4. **📊 Baholar jurnali (Reyting daftarchasi):**
   - JN (Joriy nazorat), ON (Oraliq nazorat), YN (Yakuniy nazorat), Jami ball va GPA ko'rsatkichi.

5. **🏛️ O'quv bo'limi jadval boshqaruvi:**
   - Dars jadvali faqat o'quv bo'limi xodimi tomonidan kiritiladi, o'zgartiriladi va tasdiqlanadi.

---

## 💻 Loyihani Ochish

1. Papkadagi [**`index.html`**](file:///c:/Users/User/Documents/Dasturiy_Portfolio/index.html) faylini istalgan brauzerda ikki marta bosib oching.
2. Login oynasida xohlagan rolingizni tanlab kiring.
3. Yuqori o'ng burchakdagi **“Chiqish”** tugmasi orqali boshqa rolga qaytishingiz mumkin.
4. Barcha o'zgarishlar brauzeringizning **LocalStorage** xotirasida saqlanadi.
