//Все браузерное окружение

console.log(window)

//BOM - сущности(Browser Onject Model) c помощью BOM мы можем пользоваться некоторыми специальными обьектами
console.log(window.navigator)
console.log(window.screen)
console.log(window.location)
console.log(window.history)

//DOM - (Document Object Model) Каждой элементв разметке являеться DOM - деревом , с которым мы можем взаимодейвствовать
console.log(window.document)
//DOM-узлы (children и childNodes) - Обьекты которые хранят обычные дочерние элементы(children) и элементы с текстовыми узлами(childNodes)
console.dir(window.document)
//! К глобальным переменным и методам можно обращаться без window(но если есть обьявленная переменная с название глобальной переменной, к примеру innerWidth
//который показывает шиирну окна браузера , необходимо во избежание ошибки использовать window )
//! Но также есть строго зарезервированные названия , при которых без type module, в случае записи переменной на локальном уровне или использование и вывода метода и функции с помощью window -  выдаст ошибку 