// ב
const fruits = ["בננה", "תפוח", "ענבים"];

// הבעיה: אי אפשר לשנות מערך שהוגדר ב-const באמצעות השמה מחדש.
// הפתרון: יוצרים מערך חדש באמצעות let.
let updatedFruits = fruits.concat(["תות"]);
console.log("יש " + updatedFruits.length + " פירות");

// הבעיה: sort משנה את המערך המקורי.
// הפתרון: toSorted יוצר מערך ממוין חדש.
const sortedFruits = updatedFruits.toSorted();
console.log(sortedFruits);
console.log(updatedFruits);

// הבעיה: backup מצביע לאותו מערך ולא יוצר העתק.
// הפתרון: יוצרים העתק באמצעות spread.
const backup = [...updatedFruits];
backup.push("אפרסק");
console.log("במקור יש " + updatedFruits.length + " פירות");

// הבעיה: התנאי <= גורם ללולאה להגיע גם לאינדקס שאינו קיים.
// הפתרון: משתמשים ב-<
for (let i = 0; i < updatedFruits.length; i++) {
    console.log(updatedFruits[i]);
}