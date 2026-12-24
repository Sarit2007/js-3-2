//א1 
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



