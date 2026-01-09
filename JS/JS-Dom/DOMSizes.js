//Получение длины и ширины элемента в пикселях
 
const boxElement = document.querySelector('.box')

console.log('Полная длина' , boxElement.offsetHeight)
console.log('Полная ширина' , boxElement.offsetWidth)

//Ширина только верхней и левой рамки, но подробнее - расстояние от границы элемента до внутренней части 
console.log('Ширина верхней рамки' , boxElement.clientTop)
console.log('Ширина леввой рамки', boxElement.clientLeft)
//Размеры элемента без учета рамки и scroll - бара

console.log('Полная длина без рамки и скроллбара' , boxElement.clientHeight)
console.log('Полная ширина без рамки и скроллбара' , boxElement.clientWidth)

//Смещаем элемент плавно на 10px вправо и 50 пикселей вниз
boxElement.scroll({
    top: 10,
    left: 50,
    behavior: 'smooth' ,
})


// //Размеры включая scroll и overflow auto относительно начального положения
console.log(
    'Ширина без учета рамки , но включая скролл' , 
    boxElement.scrollWidth
)
console.log(
    'Длина без рамки но включая скролл бар',
    boxElement.scrollHeight
)
//Ширина и высота невидимой прокрученной обласи(к ней можно добавлять значение , bcgjkmpez rfr ctnnths vtnjlf ыскщдд)

boxElement.scrollTop = 10
boxElement.scrollLeft = 50

//2.Координаты относительно окна браузера и полного экрана

//2.1 Получение координат
const boxElementRectPArams = boxElement.getBoundingClientRect()

console.log(boxElementRectPArams.x)
console.log(boxElementRectPArams.y)

//эти два вывода можно также представить как:
console.log(boxElementRectPArams.top)
console.log(boxElementRectPArams.left)

//Правый угол и нижний
console.log(boxElementRectPArams.right)
console.log(boxElementRectPArams.bottom)

//2.3 Получение координат с учетом позиции скрола страницы(необходимо к координатам прибавить координаты скрола страницы):
console.log(boxElementRectPArams.top + window.scrollX)
console.log(boxElementRectPArams.left +  window.scrollX)