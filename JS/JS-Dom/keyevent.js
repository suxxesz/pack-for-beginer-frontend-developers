//События клавиш keyup и keydown

document.addEventListener('keyup' , (event) => {
     console.log('Нажали на клавишу',event.target)
})
document.addEventListener('keydown' , (event) => {
    console.log('Отпустиили клавишу',event.target)
})

//в event target будут 2 спеифичных обьекта:key ,code(лучший вариант при использовании) И ketCode(таблица askkii - каждый элемент имеет свой индекс)

//проверка на нажатие определнное клавиши, отмена событий браузера

buttonElement.addEventListener('keydown' , (event) => {
    const {code , target} = event

    if(
        code === 'Tab' ||
        code === 'Numpad3'
    ){
        event.preventDefault()
    }
})

//input событие(ссылка на инпут )
//при keydown если мы нажимаем на числа то в code будет Digit и само число(Digit1Digit1Digit3)и так далее

//запрет написание чисел в инпуте 

buttonElement.addEventListener('keydown' ,  (event) => {
    if(/\d/.test(event.key)){
        event.preventDefault()
        console.log('Оtменен ввод цифры' , event.key)
    }

})

//сервис для тудобной проверки JS событий кнопок https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqbFA5cnl0TUJKRmpMZVVGWjBCTUxuOE1HY1FQUXxBQ3Jtc0tsQ1ZXbjhNQ0FQd2RWY3Y3VkY5R1BkbDBUVTNUeTB6ZzBRaFFwWDVHeWhTTkpPT0tCVUo2UHBKaHlUZ04wb0FSZjhoQk9YdWlvQ1RxeEV1UzNWVHRRbDQ5NF9nQXF5YW5TREpBVWFsZUliVTVIU3V2WQ&q=https%3A%2F%2Fwww.toptal.com%2Fdevelopers%2Fkeycode&v=9nZtqLPmcKo


//2.Событие инпут  - лучше при использовании keyup и keydown(событие инпут будет отрабатывать каждый раз когда обновляется поле ввода)

const inputElement = document.querySelector('input')
const errorMessageElement = document.querySelector('#error-message')

inputElement.addEventListener('change', () => { //работает до момента потери фокусировки на элемент
  const isInvalid = inputElement.value.length < 5

  inputElement.classList.toggle('is-invalid', isInvalid)
  errorMessageElement.textContent = isInvalid
    ? 'Минимальная длина — 5 символов'
    : ''
})


document.addEventListener('cut', (event) => {
  console.log('Событие CUT:', event)

  navigator.clipboard.readText().then((clipboardText) => {//с помощью синтаксиса промисов мы получаем данные о копируемых элементах , также можно обратиться к event.сlipboardData.getData(text/plain)
    console.log('clipboardText:', clipboardText)
  })
})

document.addEventListener('copy', (event) => {
  console.log('Событие COPY:', event)

  navigator.clipboard.readText().then((clipboardText) => {
    console.log('clipboardText:', clipboardText)
  })
})

document.addEventListener('paste', (event) => {
  console.log('Событие PASTE:', event)

  navigator.clipboard.readText().then((clipboardText) => {
    console.log('clipboardText:', clipboardText)
  })
})