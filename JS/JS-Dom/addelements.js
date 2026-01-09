
buttonElement  = document.querySelector('.box')
//Добавление нового текста
buttonElement.textContent = 'Вы поменяли цвет на красный!'
//Добавление к старому тексту
buttonElement.textContent = 'Вы добавили текст к имеющемуся'
//необходимо бымь остородным с добавлением textContent в дочерний элемент

//2.Получение разметки внутри элемента в текстовом виде
buttonElement.innerHTML
//2.1 С помощью inner HTMlможно добавлять элементы разметку  в отличии от textContent
buttonElement.innerHTML = `
    Обновленный текст
    <p>Новый параграф</p>
`
// c помощью оператора += мы буддем добавлять контент не заменяя тот , который был
//2.2 Получения элментов включая дочерний элемент
buttonElement.outerHTML

//3.Создание элемента (но не добавляет его в дом дерево)
const newButtonElement = document.createElement('p')

newButtonElement.classList.add('.inner--button')
//3.1 Добавление элемента в DOM 1 cоздаем переменную в которой храниться блок куда мвы будем добавлять 2. используем append
const sectionElement = document.firstChild

sectionElement.append(newButtonElement)
sectionElement.prepend(newButtonElement)

//4. before и after  - доабвление до и после элементов элемента

sectionElement.before(newButtonElement)
sectionElement.after(newButtonElement)

//5.replaceWith - полностью заменяет содержимое на другое

sectionElement.replaceWith(newElementButton)
//В аргументы можно передавать множество параметров и также можно вставлять обычный текст(но тэги будут выводиться как они зщаписаны)

//insertAjacentHTML - делает то же самое что и пришлые методы , но уже принимает html разметку и принимает два аргумента: 1 расположение элемента и 2 сам элемент

const textMarkup = '<b>Hello!</b>'

sectionElement.insertAjacentHTML( 'beforebegin' , textMarkup)
sectionElement.insertAjacentHTML( 'afterbegin' , textMarkup)
sectionElement.insertAjacentHTML( 'beforeend' , textMarkup)
sectionElement.insertAjacentHTML( 'afterend' , textMarkup)

//6/insertAjacentElement - вставляет только одинэлмемент по правилам  insertAjacentHTML

sectionElement.insertAjacentHTML( 'beforebegin' , newButtonElement )
sectionElement.insertAjacentHTML( 'afterbegin' , newButtonElement)
sectionElement.insertAjacentHTML( 'beforeend' , newButtonElement)
sectionElement.insertAjacentHTML( 'afterend' , newButtonElement)

//7.Удаление элмента 

sectionElement.remove()

//8. клонирование элемента (поверхностное и глубокое - true)

const copyButtonElemnt = newButtonElement.cloneNode(true)

copyButtonElemnt.append(copyButtonElemnt)

//9.Перемещение элементов

sectionElement.after(copyButtonElemnt)