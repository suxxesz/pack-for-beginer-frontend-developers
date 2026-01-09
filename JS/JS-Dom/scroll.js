const htmlElement = document.documentElement
const bodyElement = document.body

//1.Получение текущей длины и ширины окна 
console.log('Текущая длинна и ширина окна брайзера',
    htmlElement.clientHeight,
    htmlElement.clientWidth,
)
//или (способ который не считает наличие scroll  )
console.log('Текущая длинна и ширина окна брайзера',
    window.innerHeight,
    window.innerWidth,
)
//2.  Ширина целиком

console.log('Текущая длинна и ширина окна браузера',
    htmlElement.scrollHeight,
    htmlElement.scrollWidth,
)
//Но иногда scrollHeight может показать неверный результат , но для этого есть решение

const fullPageHeight = Math.max(
    htmlElement.clientHeight , htmlElement.scrollHeight ,  htmlElement.offsetHeight,
    bodyElement.clientHeight ,   bodyElement.scrollHeight ,  bodyElement.offsetHeight ,
)
console.log('точная высота страницы' , fullPageHeight)

//3.Позиции скрола
console.log(
    'Позиции скрола по вертикали и горизонтали' ,
        htmlElement.scrollX , 
        htmlElement.scrollY,
)
//4.Програмный scroll страницы
htmlElement.scroll({ //Можно также использовать scrollTo это тоже самое
    top:200 , 
    behavior: 'smooth' ,
})
//4.1 Поведение scroll(To) - движение от начальной точки, наглядный пример

setTimeout(() => {
    window.scroll({
        top:200 ,
        behavior:'smooth' , 
    })
}, 2000)
//4.2 Поведение scroll(By) - движение от положения камеры, наглядный пример
htmlElement.scrollBy({ //Можно также использовать scrollTo это тоже самое
    top:200 , 
    behavior: 'smooth' ,
})
//4.1 Поведение scroll(To) - движение от начальной точки, наглядный пример

setTimeout(() => {
    window.scrollBy({
        top:200 ,
        behavior:'smooth' , 
    })
}, 2000)

//4.3 Скролл элемента по его видимости - универсальный метод!

const boxElement = document.querySelector('#box')

boxElement.scrollIntoView({
    behavior:'smooth' ,
    block:end, //Параметры block указывают , до какой части элемента будет прокрутка
    //start end cener и nearest(Браузер сам будет решать в зависимости от положения скрола)
})