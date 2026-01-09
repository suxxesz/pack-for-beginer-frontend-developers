console.dir(document)

console.log(document.documentElement)
console.log(document.head)
console.log(document.body)//Может быть null в зависимости подключения скрипта
//для решения этой проблемы , помимо перемещения скрипта вниз разметки , можно использовать атрибут defer(отложи выполнение пока не загрузиться вся разметка)
//Тавкже существует атрибут async,который указывает , что выполнение скрпита асинхронное

//Методы body
console.log(document.body)

//Обращение к родительскому элементу body
console.log(document.body.parentElement)
//В отличии от элементов - узлы вовзращают текстовую информацию
//обращение к соседнему элементу перед body
console.log('Соседний элемент перед body:' , document.body.previousElementSibling)

console.log('Соседний узел перед body:' , document.body.previousSibling)

//соседний элемент после body
console.log('Соседний элемент после <body>' , document.body.nextElementSibling)

console.log('Соседний узел после <body>' , document.body.nextSibling)

//Вовзаращет HTML колеецию дочерних элоементов тэга
console.log('Дочерние элементы <body> :' , document.body.children)
console.log('Дочерние узлы <body> :' , document.body.childNodes)

//html Коллекция в отличии от массива хранит всегда актуальные значения 
//к ним также можно обращаться как к массиву

const divElement = document.body.children[0]

console.log('ЭЛемент div:' , divElement)

console.log('Первый дочерний элемент  внутри div' , divElement.firstElementChild)

console.log('Последний дочерний элемент  внутри div' , divElement.lastElementChild)

//parentNode и parentElement - различие
// javascript
// ...existing code...
const body = document.body;

// для <html><body>...</body></html>:
console.log(body.parentNode);     // <html>  (Element)
console.log(body.parentElement);  // <html>  (Element)

// у documentElement (html):
console.log(document.documentElement.parentNode);    // document (Node)
console.log(document.documentElement.parentElement); // null

// если узел находится в DocumentFragment:
const frag = document.createDocumentFragment();
const div = document.createElement('div');
frag.appendChild(div);
console.log(div.parentNode);     // DocumentFragment
console.log(div.parentElement);  // null (DocumentFragment — не Element)