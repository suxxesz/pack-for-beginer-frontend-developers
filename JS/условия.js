/*
    Основные понятия условий в JavaScript
*/

// 1. Оператор if
let age1 = 18;
if (age1 >= 18) {
    console.log("Вы совершеннолетний");
}

// 2. Оператор if...else
let isRaining = true;
if (isRaining) {
    console.log("Возьмите зонт");
} else {
    console.log("Зонт не нужен");
}
const temperature = 25;
if (temperature > 30) {
    console.log("Очень жарко");
} else if (temperature < 10) {
    console.log("Очень холодно");
} else {
    console.log("Погода нормальная");
}

// 3. Оператор if...else if...else
let score = 75;
if (score >= 90) {
    console.log("Отлично");
} else if (score >= 60) {
    console.log("Хорошо");
} else {
    console.log("Нужно постараться");
}

// 4. Тернарный оператор (короткая форма условия)
let isMember = false;
let price = isMember ? 100 : 150; // если isMember true, price = 100, иначе 150
console.log(price);

const year = 2025
const message = year === 2024 
    ? 'Текущий год' 
    : 'Не текущий год' 

// 5. Оператор switch (для выбора из нескольких вариантов)
let day = "Понедельник";
switch (day) {
    case "Понедельник":
        console.log("Начало недели");
        break;
    case "Пятница":
        console.log("Конец рабочей недели");
        break;
    default:
        console.log("Обычный день");
}

// 6. Логические операторы в условиях(или одно,или другое ||)
const isAdmin = true;
const age = 25
if (isAdmin || age >= 18) {
    console.log('Доступ разрешен')
}

const x = null || "" || 100;
let a = 5, b = 10;
if (a < b && b < 20) {
    console.log("b больше a и меньше 20");
}
if (a === 5 || b === 5) {
    console.log("Одна из переменных равна 5");
}
if (!isMember) {
    console.log("Вы не участник");
}
//7.Логический оператор И(и то,и другое &&)
const isLoggedIn = true;
const hasSubscription = false;
if (isLoggedIn && hasSubscription) {
    console.log("Доступ к контенту разрешен");
} else {
    console.log("Доступ к контенту запрещен");
}

const z = 0 && "Hello" && 42; // результат 0, так как это первое ложное значение
console.log(z);
const w = "Hello" && 42 && null; // результат null, так как это первое ложное значение
console.log(w);
//8.Логический оператор НЕ
let isActive = false;
if (!isActive) {
    console.log("Пользователь неактивен");
}
let isOnline = false;
if (!!isOnline) {
    console.log("Пользователь онлайн");
} else {
    console.log("Пользователь офлайн");
}
//9. Оператор nullish coalescing (??) - возвращает правое значение, если левое null или undefined
let userColor = null;
let defaultColor = "синий";
let currentColor = userColor ?? defaultColor;