# Master Template — דף נחיתה לעסקים מקומיים בישראל (`landing-master`)

תבנית מאסטר (Master Template) לדף נחיתה מהיר, נקי ומותאם ב-100% למובייל (`Mobile-First`, `RTL`) ללא תלות בכלי בנייה (Zero-Build Static HTML/CSS/JS).

## איך משכפלים ללקוח חדש תוך 10 דקות?

1. שכפל את התיקייה `landing-master` לשם העסק החדש.
2. פתח **רק** את הקובץ `config.js`.
3. עדכן את הפרטים:
   - `business` — שם העסק, תת-כותרת, עיר ותיאור קצר.
   - `theme` — צבע ראשי וצבעי מעטפת.
   - `contact` — מספר טלפון, מספר וואטסאפ (`9725...`) והודעה מוכנה מראש.
   - `services` — שירותים ומחירון.
   - `gallery` — קישורי תמונות וכיתובים.
   - `reviews` — ביקורות 5 כוכבים.
   - `location` — כתובת, קישור Waze, קישור Google Maps ושעות פתיחה.

## העלאה חינמית ל-Cloudflare Pages

1. העלה את התיקייה ל-Repository חדש ב-GitHub.
2. ב-Cloudflare Dashboard היכנס ל-**Workers & Pages → Create → Pages → Connect to Git**.
3. בחר את ה-Repository:
   - **Build command:** השאר ריק.
   - **Build output directory:** `/`
4. לחץ **Save and Deploy** — האתר באוויר תוך שניות ב-0 ₪ עלות אחסון.
