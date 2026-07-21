# My Tasks — To-Do List App

تطبيق قائمة مهام كامل (React + Vite) بتصميم Glassmorphism عصري، مقسّم لكومبوننتس منفصلة.

## طريقة التشغيل

```bash
npm install
npm run dev
```

بعدها افتح الرابط اللي هيظهر في التيرمينال (عادة http://localhost:5173).

## بناء نسخة الإنتاج

```bash
npm run build
```

## هيكل الملفات

```
src/
├── main.jsx                 نقطة تشغيل React
├── App.jsx                  الكومبوننت الرئيسي (بيربط كل حاجة ببعض)
├── styles/
│   └── global.css           الخطوط + الأنيميشن + الأنماط العامة
├── data/
│   └── constants.js         الألوان، الفئات، الأولويات، بيانات تجريبية
├── utils/
│   └── helpers.js           دوال مساعدة (تنسيق التاريخ...) + أنماط مشتركة
└── components/
    ├── Header.jsx           الشعار + العنوان + التاريخ + أيقونات
    ├── Hero.jsx              العنوان الرئيسي والوصف
    ├── TaskForm.jsx          فورم إضافة مهمة جديدة
    ├── FilterBar.jsx         أزرار الفلاتر (All / Active / Completed / High)
    ├── TaskList.jsx          عرض قائمة المهام
    ├── TaskCard.jsx          كارت مهمة واحدة (عرض + تعديل)
    ├── PriorityBadge.jsx     شارة الأولوية الملونة
    ├── ProgressRing.jsx      دائرة التقدم (SVG)
    ├── ProgressPanel.jsx     كارت الإحصائيات (Total/Completed/Remaining)
    └── GlassCard.jsx         الكارت الزجاجي القابل لإعادة الاستخدام
```

كل كومبوننت مسؤول عن حاجة واحدة بس، وده بيسهّل التعديل والتوسعة لاحقًا (زي ربط التطبيق بـ API أو قاعدة بيانات).
