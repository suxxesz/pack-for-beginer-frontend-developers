const buttonElement = document.addEventListener('.button')

//сотсояние фокуса и событие focus и blur

buttonElement.addEventListener('focus' , (event) => {
    console.log('Вы навели на кнопку')

    event.preventDefault()

})

//blur - расфокусировка

buttonElement.addEventListener('blur' , (event) => {
    console.log('Вы убрали фокус с кнопки')

    event.preventDefault()

})

//focus и blur как методы(принудительная фокусировка элементов)

buttonElement.focus()

setTimeout(() => {
    buttonElement.blur()
},  2000)

//проблема возникает если повесить обработчик на document , при обычных событиях ничего не произойдет < но используя focusin и focusout все корректно заработает

document.addEventListener('focusin' , (event) => {
    if(event.target.matches('button')){
        console.log('Поле ввода в фокусе')
    }
})

document.addEventListener('focusout' , (event) => {
    if(event.target.matches('button')){
        console.log('Поле ввода вne фокусa')
    }
})

//2.Взятие любого элемента в фокус чекрез HTMl аттрибут tabindex='число (положительное - можно фокус, иначе нет)'
