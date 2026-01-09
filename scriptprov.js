import {buttonElement ,  colorCustomizationElement , radiusCustomizationElement , 
    widthCustomizationElement, resultElement , addButtonElement ,
     sectionElement, removeButtonElement , 
    removeEachButtonElement ,formElement , formText } from './importedscript.js'

const changeColor = () => {
    const color = Math.random() > 0.5
    try{
    if(color) {
        buttonElement.style.background = 'red'
        resultElement.textContent = 'Вы поменяли цвет на красный!'
    }   
    else {
            buttonElement.style.background = 'blue'
            resultElement.textContent = 'Вы поменяли цвет на синий!'
    }
}
catch {
    throw new Error('Ошибка!')
}
}
const createdElements = []

const addElement = () => {
    const newElement = document.createElement('button')
            newElement.textContent = ('Привет')
        newElement.classList.add('box-button')
    
        sectionElement.append(newElement)

        const elementId = Date.now()
        newElement.dataset.id = elementId

        createdElements.push({
        id: elementId,
        element: newElement
    })
    console.log(createdElements)
}
const removeElement = () => {
        sectionElement.replaceChildren()  
}
document.addEventListener('click' ,  (event) => {
    if(event.target.classList.contains('button-add')){
        addElement(event.target)
    }
})

colorCustomizationElement.addEventListener('click' ,() => {
    setTimeout(() => {
        changeColor()}
    , 300);
})

removeButtonElement.addEventListener('click' , () => {
    setTimeout(() => {
        removeElement()
    }, 300);
})
const burgerButtonElement = document.querySelector('main')


document.addEventListener('chage' , (event) => {
    if(!event.target.classList.contains('input--pole')){
        return
    }

    isInvalid = formElement.value.length > 8 
    isntNums = /\d/.test(event.key)

        if(!isInvalid){
            formText.textContent = 'Длинна должна быть не меньше 12 символов!'
            formElement.classList.toggle('red-input')
        }
        if(isntNums){
            formText.textContent = 'ИМя не должно содержать цифры!'
            formElement.classList.toggle('red-input')
        }
})