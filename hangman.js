
 //ב

// ב1

// משתנים
const words = ["apple", "banana", "orange", "grape", "mango", "peach", "lemon", "cherry", "melon", "kiwi"];
let guessedLetters = [];
let hiddenWord = "";
let wrongGuesses = 0;
let startDate;
let secretWord = "";
const MILLISECONDS_IN_SECOND = 1000;
const SECONDS_IN_MINUTE = 60;

// 1. start - התחלת משחק
function start() {
    startDate = new Date();
    guessedLetters = [];

    if (words.length > 0) {
        const randomIndex = Math.floor(Math.random() * words.length);
        secretWord = words[randomIndex];
        words.splice(randomIndex, 1);
    } else {
        document.body.innerHTML = "<h2>נגמרו המילים במאגר!</h2>";
        return;
    }

    hiddenWord = "_".repeat(secretWord.length);
    wrongGuesses = 0;
    render();
}

function secondsFromDate(date) {
    return Math.floor((new Date() - date) / MILLISECONDS_IN_SECOND);
}

function formatDuration(seconds) {
    const minutes = Math.floor(seconds / SECONDS_IN_MINUTE);
    const remainingSeconds = seconds % SECONDS_IN_MINUTE;

    if (minutes === 0) {
        return remainingSeconds === 1 ? "שנייה" : `${remainingSeconds} שניות`;
    }

    let result = minutes === 1 ? "דקה" : `${minutes} דקות`;

    if (remainingSeconds > 0) {
        result += remainingSeconds === 1
            ? " ו-1 שנייה"
            : ` ו-${remainingSeconds} שניות`;
    }

    return result;
}


// 2. renderWord - הדפסת המילה המוסתרת
function renderWord() {
    document.body.innerHTML += `<p class="word">${hiddenWord.split("").join(" ")}</p>`;
}


// 3. renderImage - הדפסת התמונה
function renderImage() {
    document.body.innerHTML += `<img class="gallows" src="images/${wrongGuesses}.svg">`;
}


// 4. renderKeyboard - יצירת המקלדת
function renderKeyboard() {
    let firstLetter = "a".charCodeAt(0);
    let lastLetter = "z".charCodeAt(0);

    for (let i = firstLetter; i <= lastLetter; i++) {
        let letter = String.fromCharCode(i);
        let disabled = guessedLetters.includes(letter.toLowerCase())
            ? "disabled='disabled'"
            : "";

        document.body.innerHTML += `<button class="key" ${disabled} onclick="chooseLetter('${letter}')">${letter}</button>`;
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
        document.body.innerHTML += `<h2 class="result win">כל הכבוד! ניצחת!</h2>`;
        document.body.innerHTML += `<p>המילה: ${secretWord}</p>`;
        document.body.innerHTML += `<p>משך המשחק: ${formatDuration(secondsFromDate(startDate))}</p>`;
        document.body.innerHTML += `<button class="new-game" onclick="start()">משחק חדש</button>`;
    }
    else {
        document.body.innerHTML += `<h2 class="result lose">המשחק נגמר! נפסלת.</h2>`;
        document.body.innerHTML += `<p>המילה: ${secretWord}</p>`;
        document.body.innerHTML += `<p>משך המשחק: ${formatDuration(secondsFromDate(startDate))}</p>`;
        document.body.innerHTML += `<button class="new-game" onclick="start()">משחק חדש</button>`;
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

    guessedLetters.push(lowerLetter);
    render();
}


// הפעלת המשחק
start();
