# Caesar Family Trips

אוסף ציבורי של מדריכי הטיולים המשפחתיים שלנו: מסלולים שבאמת נסענו, מחירים ששילמנו,
קישורים שימושיים והמלצות כנות על מה שהיה שווה ומה פחות.

**האתר החי:** https://ronen-keisar.github.io/caesar-family-trips/

## המדריכים

| טיול | תקופה | מדריך |
|---|---|---|
| רומניה: בוקרשט וחבל טרנסילבניה | קיץ 2026 | הועבר ל[אתר הטיול](https://transyl-vacation.lovable.app) |
| קוריאה הדרומית, טאיוואן וורשה | סתיו 2025 | הועבר ל[אתר הטיול](https://back-for-seconds.lovable.app) |

## מבנה האתר

כל טיול נמצא בתיקייה עצמאית עם `index.html`, מסמכי העיצוב שלו וכלי ה־PDF שלו.
הקובץ `index.html` בשורש הוא דף הבית שמחבר בין כל המדריכים.

```text
caesar-family-trips/
├── index.html
├── romania-2026/
│   ├── index.html
│   ├── README.md
│   ├── DESIGN.md
│   └── tools/build-pdf.mjs
├── korea-2025/
│   ├── index.html
│   ├── README.md
│   └── DESIGN.md
└── ...
```

כשמוסיפים טיול חדש, יוצרים עבורו תיקייה חדשה ומוסיפים כרטיס לדף הבית.

הנוהל המלא, כולל בדיקת פרטיות, מבנה התיקייה ובדיקות לפני פרסום, נמצא ב־[`ADDING-A-TRIP.md`](ADDING-A-TRIP.md).
