//1.События в JS имеют 100 разных вариантов , сегодня разберем события по click

//1 cпособ через атрибут on+твое событие(в наше случае onclick) и в скобки можно указать код либо вызов функции с явным ее вызовом через скобки но это не самый правильный способ

//2. 
const someButton = querySelector('.box')

someButton.onclick = () => {
    someButton.style.color = 'red'
}
//или
const logMessage = () => {
    console.warn('Не стоило нажимать на кнопку!')
}

someButton.onclick = logMessage
//вызывать саму функцию не надо!
// c помощью onclick мы не можем присвоить 2 обработчик 2 раза 

//3. addEventListener - лучший вариант добавления обработчика, теперь мы можем добавить 2 обработчика и они корректно сработают

someButton.addEventListener('click' , () => {
    console.log(1)
})
//3.1 Удаление обработчика событий , но чтобы все сработало корректно , нужно передать во второй аргумент имя функции, с анонимной стрелочной так не сработает

const cleanerButtonElement = querySelector('.secondary-button')

cleanerButtonElement.addEventListener('click', () => {
    someButton.removeEventListenet('click' , )
})
//4. event - обьект который хранит информацию о событии(самое важное - target которое хранит информацию о том , к какому элементу привязан обработчик событий )

someButton.addEventListener('click' , (event) => {
    console.log(event)
})

//5.!Всплытие(Пример: от исходного элемента к родительскому(от исходного до document)) и погружение !
//5.1 Всплытие(bubbling) самое глубокое событие всплытия называют целевым(самый клубокий , с которого началось дейвствие) , к нему можно получить доступ через event.target
someButton.addEventListener('click' , (event) => {
    console.log('Клик по button1' , event.target)
})
//5.1-1 currentTarget - текущее событие элемента(обработчик элемента)
someButton.addEventListener('click' , (event) => {
    console.log('Клик по button1' , event.target)
})
//или с помощью function и использования this,выведет тоже самое что и с event.currentTarget
someButton.addEventListener('click' , function () {
    console.log('Клик по button1' , this)
})
//5.1-2 Отмена всплытия события(event.stopPropagation)
someButton.addEventListener('click' , (event) => {
    console.log('Клик по button1' , event.target)
    event.stopPropogation //теперь обработка события остановиться толька на том элементе , с которым произошел клик 
})
//5.1-3 Жесткая отмена событий обработчика(выполниться до определенного обработчика событий)
someButton.addEventListener('click' , (event) => {
    console.log('Клик по button1' , event.target)
    event.stopImmeditatePropogation //теперь обработка события остановиться толька на 'том элементе , другие обработчики ниже не сработают
})
someButton.addEventListener('click' , (event) => {
    console.log('Клик по button1' , event.target)
    event.stopPropogation 
})
someButton.addEventListener('click' , (event) => {
    console.log('Клик по button1' , event.target)
    event.stopPropogation 
})
//5.2 Погружение (3 фазы - погружение, event target и всплытие) и с поммощью третьего аругмента (true) обработчик узнает , что ему надо выполниться на раннем этапе(погружении)
someButton.addEventListener('click' , (event) => {
    console.log('Клик по button1' , event.target)
    event.stopPropogation 
} , true )