# الاقتصاد الكلي لطلبة الجامعة والسياسة والقانون — saifistudio

منصة تعليمية عربية تفاعلية مستضافة على **GitHub Pages**، تشرح أسس **الاقتصاد الكلي** من ثلاث زوايا متكاملة: اقتصادية، سياسية، وقانونية، مع ملخص صوتي عربي مدبلج ومتزامن مع النص (`assets/macro_dub_ar.mp3` + `assets/macro_dub_ar.vtt`).

## المحتويات
- **`index.html` / `styles.css` / `app.js`**: واجهة عربية RTL متجاوبة مع مشغل صوتي بالفصول، 7 محاور أكاديمية قابلة للتصفية، محاكيات تفاعلية (GDP، التضخم، الموازنة العامة)، واختبار تقييم ذاتي من 6 أسئلة.
- **`assets/macro_dub_ar.mp3`**: ملخص صوتي عربي أصلي (بصوت `ar-SA-HamedNeural` عبر `edge-tts`) ممزوج بمؤثرات انتقال صوتية وطبقة خلفية هادئة عبر `FFmpeg`.
- **`assets/macro_dub_ar.vtt` & `assets/macro_chapters.json`**: النص المتزامن وفصول التشغيل.
- **`audio/build_audio.py`**: سكربت إعادة توليد الملف الصوتي والفصول.
- **`dubbing_pipeline.py`**: أداة محلية جاهزة لدبلجة أي فيديو تملك حق استخدامه إلى العربية مع خفض الصوت الأصلي للحفاظ على المؤثرات الصوتية.

## مرجع الفيديو الخارجي
- [comprendre l'économie facilement en 30 minutes](https://youtu.be/H0ouKPhf86Y) — قناة **EGtube “Economie & Gestion”**.
- لا يتضمن هذا المستودع إعادة رفع الفيديو المحمي بحقوق نشر للغير؛ تم إنتاج ملخص صوتي عربي أصلي تعليمي باسم **saifistudio** مع إرفاق رابط المرجع.

## الأدوات المرشّحة من مرجع Muse Studio (18 مستودعاً)
1. **[FFmpeg](https://github.com/FFmpeg/FFmpeg)** — مثبّت ومستخدم فعلياً لمزج الصوت والمؤثرات والتصدير.
2. **[Remotion](https://github.com/remotion-dev/remotion)** — لتوليد فيديوهات رسوم بيانية وموشن جرافيك برمجياً.
3. **[video-use](https://github.com/browser-use/video-use)** — لأتمتة القص والمونتاج عند الحاجة.

## الحقوق والملكية الفكرية
© 2026 **saifistudio** (`saifiwalidest@gmail.com`). راجع ملف [LICENSE](LICENSE).
