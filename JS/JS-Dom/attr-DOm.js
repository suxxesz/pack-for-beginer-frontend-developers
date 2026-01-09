const buttonElement = document.getElementById('calc-csslink')//Получение доступа к элементу через id

console.log(buttonElement)

//Получение элемента по селектору(можно указывыать селекторы по id (#) и по классам (.))
let buttonSelector1 = document.querySelector('button')
let buttonSelector2 = document.querySelector('#calc-csslink')
let buttonSelector3 = document.querySelector('.button').firstElementChild

//Получение всех элементов селектора(в случае повтороного обращение к этому методу , желательно не повторять documnet а обращаться к добавленной ранее переменной . чтобы задать логистику коду)
const allSelectors = document.querySelectorAll('main')
const allSelectorsList = document.querySelectorAll(`.box1 , box2 , box3`)//Обращение к 3 классам в рамках одного параметра через ``
allSelectors.forEach((elements) => {
    console.log('Элементы списка' , elements)
})
const buttonElements = allSelectors.querySelector('.header1__wrapper')
// ближайший родитель, соответствующий селектору (включая сам элемент)
const closestMain = allSelectors.closest('main');
console.log('Ближайший предок <main> (включая элемент):', closestMain);

// ближайший предок по селектору, исключая сам элемент
const closestMainExcludingSelf = buttonElement.parentElement?.closest('main') || null;
console.log('Ближайший предок <main> (исключая элемент):', closestMainExcludingSelf);
// Поиск по имени тега
const elemsByTag = document.getElementsByTagName('p');
console.log('Elements by tag <p>:', elemsByTag);
Array.from(elemsByTag).forEach((el, i) => console.log(`p[${i}]`, el));

// Поиск по имени класса
const elemsByClass = document.getElementsByClassName('header1__wrapper');
console.log('Elements by class .header1__wrapper:', elemsByClass);
[...elemsByClass].forEach((el, i) => console.log(`.header1__wrapper[${i}]`, el));

// Поиск по атрибуту name
const elemsByName = document.getElementsByName('username');
console.log('Elements by name="username":', elemsByName);
elemsByName.forEach((el, i) => console.log(`name=username[${i}]`, el));


//для элементов дом дерева необходимо добавлять суффикс Element(s)
//data атрибуты в разметке записываются в тэге(faya-js-item) и к ним можно обращаться через querySelector через квадратные скобки