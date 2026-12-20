**עברית** | [English](EMBED.md)

# הצבת הנגן בעמוד

החליפו את `<tenant>` ואת `<channel>` במזהים שלכם ב-ViewStream. אפשר להעתיק את קוד ההטמעה גם מתוך **הטמעה ושיתוף** ב-Studio.

## ברירת המחדל: iframe

```html
<iframe src="https://player.viewstream.co.il/e/<tenant>/live/<channel>"
        allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="no-referrer-when-downgrade"
        style="aspect-ratio:16/9;width:100%;border:0"></iframe>
```

זו ההטמעה המומלצת. ViewStream בוחרת את השידור ואת ההגדרות, ולכן עדכוני נגן ושינויים בשידור מגיעים לאתר שלכם בלי שום
שינוי מצדכם.

**סרטונים עומדים וריבועיים.** הנגן תמיד מציג את כל התמונה בתוך ה-iframe: סרטון עומד (9:16) ב-iframe של 16:9 מקבל פסים
בצדדים, אף פעם לא חיתוך. כדי להציג סרטון עומד גדול יותר, תנו ל-iframe את הצורה של הסרטון, למשל `aspect-ratio:9/16;max-height:85vh`.
הצורה נמצאת ב-API (`display.width`, `display.height`, `display.aspect` של הסרטון) וב-master playlist שלו
(`#EXT-X-SESSION-DATA` `com.viewstream.source` = `WxH`).

הנתיב הוא `/e/<tenant>/live/<channel>`, `/e/<tenant>/vod/<video id>` או `/e/<tenant>/clip/<clip id>`.

| אפשרות בשאילתה | משמעות |
|---|---|
| `autoplay=1` | התחלה במצב מושתק |
| `lang=he`, `en`, `ru` או `ar` | שפת הנגן |
| `config=<name>` | תצורת נגן בעלת שם |
| `start=<seconds>` | נקודת ההתחלה. לא לשידור חי |

## תגית נגן, כשהעמוד צריך לתקשר עם הנגן

אם העמוד צריך להאזין לאירועי הנגן, פתחו את [הדוגמה לערוץ חי](../examples/he/live-channel.html) והעתיקו את הקוד. הוא קורא ל-Delivery API עם מזהי הארגון והערוץ ומעביר את כתובת ה-HLS שהתקבלה אל `embed.js`. הגדרות שהעמוד שולח גוברות על תצורת Studio.

| מאפיין | משמעות |
|---|---|
| `data-config` | תצורת נגן בעלת שם |
| `data-skin` | סקין מובנה (`classic`, `cinema`, `neon`, `glass`, `minimal`, `emoji`, `retro`, `round`) או מזהה סקין מתוך `/skins/` |
| `data-lang` | `he`, `en`, `ru` או `ar` |
| `data-autoplay="1"` יחד עם `data-muted="1"` | ניגון אוטומטי. דפדפנים מאפשרים אותו רק במצב מושתק |
| `data-aspect` | למשל `16:9` |
| `data-shape` | `auto` (צורת הסרטון עצמו), `landscape` (16:9) או `portrait` (9:16); ברירת מחדל: תצורת הנגן |
| `data-width` | רוחב מרבי בפיקסלים |

הרשימה המלאה נמצאת במסמך [OPTIONS.he.md](OPTIONS.he.md).

ב-`<iframe>` ‏(`https://player.viewstream.co.il/e/...`) הנגן ממלא את המסגרת שנתתם ומציג את כל התמונה. כדי שהמסגרת תקבל את
צורת הנגן (16:9, ‏9:16, או צורת הסרטון עצמו ב-`auto`), הוסיפו פעם אחת בעמוד:

```html
<script src="https://player.viewstream.co.il/embed-resize.js" async></script>
```

הסקריפט מאזין להודעה של הנגן `{type: "vs:shape", shape, aspect, width, height}`. ‏`?shape=` בקישור של ה-iframe קובע את
הצורה למסגרת הזאת.

## אירועים

האזינו על תיבת הנגן או על כל אלמנט אב שלה, כי האירועים מבעבעים למעלה.

| אירוע | `detail` | מתי |
|---|---|---|
| `vs:ready` | `{player, engine}` | הנגן נוצר. `player` הוא נגן Video.js |
| `vs:error` | `{error}` | הטוען נכשל |
| `vs:config` | `{theme, config}` | התצורה הוחלה |
| `vs:cinema` | `{on}` | מצב קולנוע הופעל או כובה |

```js
document.addEventListener('vs:ready', function (e) {
  var player = e.detail.player;
  player.on('play', function () { /* ... */ });
});
```

האירועים מגיעים לעמוד שלכם רק עם תגית הנגן. בתוך iframe הם נשארים בתוך ה-iframe.

אירועי Video.js הרגילים, כמו `play`, `pause` ו-`ended`, פועלים. קראו מידע מהנגן, ואל תשנו מהעמוד שלכם את המקור שלו או
את ההגדרות שלו.

## שידורים

השידורים מועברים כ-HLS עם מקטעי fMP4. ViewStream בוחרת את פורמט הסטרימינג, ולכן אל תבנו שום דבר שתלוי בו.

## פרסומות (VAST)

הפעלת הפרסומות ותגיות הפרסום נקבעות בתצורת הנגן שלכם ב-ViewStream Studio. אין צורך בשום דבר בעמוד שלכם. הנגן מטפל ב:

- פרסומות VAST 4.x ו-VMAP 1.0, כולל wrappers (עד 5 קפיצות) ורצפי פרסומות (pods)
- פרסומת לפני התוכן (pre-roll) בשידור חי; לפני התוכן, באמצעו ואחריו (pre, mid, post) בסרטון ובצפייה חוזרת
- זמן עד לדילוג, מעבר לאתר המפרסם בלחיצה, פיקסלי מעקב וקודי שגיאה של VAST
- קובצי פרסומת מסוג MP4
- כשל בפרסומת: אם פרסומת נכשלת או לא מתחילה בזמן, התוכן מתנגן

שני כפתורי ה-VAST בסביבת העבודה משתמשים בפרסומות הדגמה של ViewStream, כדי שתוכלו לעצב את סרגל הפרסומת.

## הסכמה ודיווחי צפייה

הנגן מדווח על הצפייה ל-ViewStream. השאירו את הדיווח פעיל בסביבת הייצור, כי הסטטיסטיקות שלכם תלויות בו. נעשה שימוש רק
במזהה צופה אנונימי ומגובב (hashed), ובלי הסכמה לא נעשה שימוש במזהה כלל.
