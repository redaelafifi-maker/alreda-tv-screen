==============================================
شاشة تلفزيون محل الرضا — دليل المشروع
رابط الشاشة: https://alreda-screen.web.app/tv2.html
لوحة التحكم: https://alreda-screen.web.app/index.html
==============================================

== 1) قائمة الإعلانات الحالية (Firestore: alredaScreenItems) ==
- الترتيب 4: فيديو المحل — الأسعار (Leda)
    النوع: video | المدة: 45 ثانية
    الرابط: https://github.com/redaelafifi-maker/alreda-shop-system/releases/download/alreda-tv-ad-v1/1-alreda-ad-v2.mp4
- الترتيب 5: مبادرة أهلنا — خصم 50% وتبرعات بلا عمولة
    النوع: video | المدة: 34 ثانية
    الرابط: https://alreda-screen.web.app/ads/mobadarat-ahlna-promo.mp4

== 2) إعدادات الشاشة (Firestore: alredaScreenConfig/main) ==
- اسم الشاشة: الرضا – مركز خدمات معتمد
- نص الشريط المتحرك: أهلاً وسهلاً بكم في محل الرضا  •  شواحن وكابلات وسماعات  •  فودافون كاش وانستاباي وأورنج كاش وشحن وفواتير  •  وقريباً الطباعة والتصوير والسكانر  •  نورتونا

== 3) ملفات الميديا على السيرفر (تحت /ads/) ==
- إطارات إعلان الأسعار (الوضع الآمن):
    https://alreda-screen.web.app/ads/land6/s1_0.jpg
    https://alreda-screen.web.app/ads/land6/s2_0.jpg
    https://alreda-screen.web.app/ads/land6/s3_0.jpg
    https://alreda-screen.web.app/ads/land6/s4_0.jpg
    https://alreda-screen.web.app/ads/land6/s5_0.jpg
    https://alreda-screen.web.app/ads/land6/s6_0.jpg
    https://alreda-screen.web.app/ads/land6/s7_0.jpg
    https://alreda-screen.web.app/ads/land6/s8_0.jpg
    https://alreda-screen.web.app/ads/land6/s9_0.jpg
- صوت إعلان الأسعار: https://alreda-screen.web.app/ads/ad8-audio9.m4a
- فيديو الأسعار الاحتياطي: https://alreda-screen.web.app/ads/ad8-shop.mp4
- فيديو حاد احتياطي: https://alreda-screen.web.app/ads/ad8-sharp.mp4 + ad8-bg-poster.jpg
- إعلان مبادرة أهلنا:
    فيديو: https://alreda-screen.web.app/ads/mobadarat-ahlna-promo.mp4
    صورة: https://alreda-screen.web.app/ads/mobadarat-ahlna-promo.png
    صوت:  https://alreda-screen.web.app/ads/mobadarat-ahlna-promo.m4a
- صور QR: /ads/loyalty-qr.png و /ads/loyalty-qr-tile.png (المستخدم في الشريط العلوي)
- شرائح قديمة محذوفة من القائمة لكن لسه على السيرفر: /ads/qr-inquiry-noqr.png

== 4) الخطوط (Google Fonts، مجانية) ==
- Cairo — كل النصوص (أوزان 400-900)
- Rakkas — كلمة "الرضا" في الشريط العلوي

== 5) شجرة ملفات المشروع (Hosting site: alreda-screen) ==
/
├── tv2.html            ← صفحة الشاشة الرئيسية
├── tv.html             ← نسخة قديمة بديلة
├── index.html          ← لوحة التحكم (تسجيل دخول مدير)
├── style.css           ← كل التنسيقات
├── tv.js               ← منطق التشغيل
├── sw.js               ← عامل الخدمة (الكاش والأوفلاين) — النسخة alreda-v43-1
├── firebase-config.js  ← إعدادات الويب العامة
├── intro.html          ← ملف انترو غير مستخدم حالياً (ملغي بطلب صاحب المحل)
└── ads/
    ├── land6/ (s1_0..s9_0 .jpg)
    ├── ad8-audio9.m4a, ad8-shop.mp4, ad8-sharp.mp4, ad8-bg-poster.jpg
    ├── mobadarat-ahlna-promo.{mp4,png,m4a}
    ├── loyalty-qr.png, loyalty-qr-tile.png
    └── qr-inquiry-noqr.png (غير مستخدم)

== 6) ملاحظات تشغيل ==
- الوضع الآمن (الافتراضي على التلفزيون): إعلان الأسعار = إطارات land6 + صوت ad8-audio9.m4a.
  أي فيديو آخر = صورة ثابتة (نفس اسم الفيديو .png) + صوت (نفس الاسم .m4a).
- وضع الفيديو الحقيقي يتفعّل بـ ?video=1 في الرابط أو tvMode=video في التخزين المحلي.
- الشاشة بتحدّث نفسها تلقائياً عند تغيير القائمة (Firestore onSnapshot).
- القراءة من Firestore عامة؛ الكتابة من لوحة التحكم فقط.
