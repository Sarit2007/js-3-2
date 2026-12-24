// א
// א1
const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
function formatHebrewDate(date) {   // הפונקציה שכתבנו בכיתה
    return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
}

function addDays(date, count) {
    // להחזיר תאריך חדש: count ימים אחרי date. התאריך המקורי לא ישתנה
    const start = new Date(date);
    start.setDate(start.getDate() + count);
    return start;
}

function isWeekend(date) {
    // להחזיר true אם התאריך הוא שישי או שבת
    return date.getDay() === 5 || date.getDay() === 6;
}

const today = new Date();
console.log(formatHebrewDate(today));
const futureDate = addDays(today, 30);
console.log(formatHebrewDate(futureDate), isWeekend(futureDate));
console.log(formatHebrewDate(today));


// א2
const list = ["חלב", "לחם", "ביצים"];

// הוספת פריטים לרשימה
list.push("גבינה");
list.unshift("מים");
// נקבל: מים, חלב, לחם, ביצים, גבינה
console.log(list.join(", "));

// הוצאת הפריט הראשון והאחרון
const lastItem = list.pop();
const firstItem = list.shift();
// הוצאנו: גבינה ומים
console.log("הוצאנו:", lastItem, firstItem);
// נשאר: חלב, לחם, ביצים
console.log("נשאר:", list);

// מחיקת לחם והוספת שוקולד
const breadIndex = list.indexOf("לחם");
if (breadIndex !== -1) {
    list.splice(breadIndex, 1);
}
const eggsIndex = list.indexOf("ביצים");
list.splice(eggsIndex + 1, 0, "שוקולד");
// נקבל: חלב, ביצים, שוקולד
console.log(list);

// יצירת מערכים חדשים
const sortedList = list.toSorted();
const reversedList = list.toReversed();
const copy = [...list];
copy.push("עוגיות");
// נקבל: ביצים, חלב, שוקולד
console.log(sortedList);
// נקבל: שוקולד, ביצים, חלב
console.log(reversedList);
// נקבל: חלב, ביצים, שוקולד, עוגיות
console.log(copy);
// אורך הרשימה המקורית: 3
console.log("אורך list:", list.length);
// אורך ההעתק: 4
console.log("אורך copy:", copy.length);

// החלפת הפריט הראשון בלי לשנות את הרשימה המקורית
const newList = list.with(0, "קפה");
// הרשימה המקורית נשארת ללא שינוי
console.log("list:", list);
// הרשימה החדשה מתחילה בקפה
console.log("newList:", newList);

// יצירת פונקציה שמחזירה רשימה חדשה
function addItem(items, item) {
    return [...items, item];
}
let shopping = [];
shopping = addItem(shopping, "חלב");
shopping = addItem(shopping, "לחם");
// נקבל: חלב, לחם
console.log("shopping:", shopping);