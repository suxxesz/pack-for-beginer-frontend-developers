//делигирование событий 
//1.При добавлении новых элементов , обработчик события не сможет добавиться , так как добавление обработчика происходит до добаления элементов
//для того чтобы решить эту проблему надо добавить обработчик для всех элементов :
const onToDoItemClick = (toDoElement) => {
    toDoElement.classList.add('is-completed')
}

//Производим делигирование (проверяем содержания класса todo__item и добавляем вызов функции eventTarget.Тeперь обработчик работает также для новых добавленных элементов   )
//В случае если в элементе есть еще элемент , то код будет работать некооректно,поэтому необходимо переписать код , который будет ссылаться на
//ближайший родительский элемент (even.target.classList.closest('todo__item'))
document.addEventListener('click' , (event) => {
    if(event.target.classList.contains('todo__item')){
        onToDoItemClick(event.target)
    } 
})
//Функиця которая добавляет элемент
const addNewToDoElement = () => {
    const newToDo = document.querySelector('todo__item')
    const newToDoMarkup = `<li class="todo__item">Todo item...</li>`

    newToDo.insertAdjacentElement('beforeend' , newToDoMarkup)
}

//Кастомные события

//Отключение событий юраузера

//Для ссылки
linkElement.addEventListener('click' , (event) => {
    event.preventDefault()
})
//Для формы(сущность submit)

formElement.addEventListener('submit' , (event) => {
    event.preventDefault()
})