//ב

// ב1

// משתנים
let secretWord = "Apple";
let hiddenWord = "";
let wrongGuesses = 0;


// 1. start - התחלת משחק
function start() {
    hiddenWord = "_".repeat(secretWord.length);
    wrongGuesses = 0;
    render();
}


// 2. renderWord - הדפסת המילה המוסתרת
function renderWord() {
    document.body.innerHTML += `<p>${hiddenWord.split("").join(" ")}</p>`;
}


// 3. renderImage - הדפסת התמונה
function renderImage() {
    document.body.innerHTML += `<img src="images/${wrongGuesses}.svg">`;
}


// 4. renderKeyboard - יצירת המקלדת
function renderKeyboard() {
    let firstLetter = "a".charCodeAt(0);
    let lastLetter = "z".charCodeAt(0);

    for (let i = firstLetter; i <= lastLetter; i++) {
        let letter = String.fromCharCode(i);

        document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
    }
}


// 5. render - ציור המשחק
function render() {
    document.body.innerHTML = '';

    renderImage();

    if (hiddenWord !== secretWord && wrongGuesses < 7) {
        renderKeyboard();
        renderWord();
    }
    else if (hiddenWord === secretWord) {
        document.body.innerHTML += `<h2>כל הכבוד! ניצחת!</h2>`;
        document.body.innerHTML += `<p>המילה: ${secretWord}</p>`;
    }
    else {
        document.body.innerHTML += `<h2>המשחק נגמר! נפסלת.</h2>`;
        document.body.innerHTML += `<p>המילה: ${secretWord}</p>`;
    }
}


// 6. chooseLetter - בחירת אות
function chooseLetter(letter) {
    let lowerWord = secretWord.toLowerCase();
    let lowerLetter = letter.toLowerCase();

    let position = 0;

    if (lowerWord.includes(lowerLetter, position)) {

        while (lowerWord.includes(lowerLetter, position)) {

            position = lowerWord.indexOf(lowerLetter, position);

            hiddenWord =
                hiddenWord.slice(0, position) +
                secretWord.charAt(position) +
                hiddenWord.slice(position + 1);

            position++;
        }
    }
    else {
        wrongGuesses++;
    }

    render();
}


// הפעלת המשחק
start();
