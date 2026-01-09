const boxElement = document.querySelector('.box1')

boxElement.style.position = 'relative'
boxElement.style.top = '80px'

boxElement.style.borderWidth = '10px'
boxElement.style.borderRadius = '4px'

boxElement.style.width = '200px'

//Группированная перезапись свойств с помощью (``)

boxElement.style.cssText = `
    position: relative;
    width:100px
    height:100px;
    border:2px solid red;
`
//Такой способ полностью перезаписывает стиль к элементу ,значит он удалит не записанные стили, поэтому можно испольховать += чтобы добавить к прошлому атрибуту другие свойства
boxElement.style.cssText += `
    position: relative;
    width:100px
    height:100px;
    border:2px solid red;
`
//обращение к глобальным стилям-
console.log(
    'Вычисленные значения стилей boxElement',
    getComputedStyle(boxElement)
)
console.log(
    'Ширина boxElement',
    getComputedStyle(boxElement).width
)
//Управление классами
boxElement.className+= ' red' //Добавление новго класса с помощью +- и пробела 
//этот способ обычно не испоьзуют , тк он не удобен, для этого существует другой способ через classList , в котором храниться особый  тип данных и имеет свои методы
//добавление
boxElement.classList.add('red' , 'big')
//удаление класса
boxElement.classList.remove('red' , 'big')
//добавляет класс если у элемента класса нет , или удаляет если класс есть(во второй параметр мы указываем условие, очень полезная фишка)
const completeValidation = true

boxElement.classList.toggle('box' , completeValidation)
//оченеь полезный метод на реальной практике , добавляя класс в зависимости от условия дает возомжность реализовывать бургеркнопки , окрашивание каких либо иконок в зависимости от валидации и . т . п

//проверка на содержание, в случае если есть - true , иначе - false
boxElement.classList.contains('red' , 'big')

//!!! Изменение css переменных принимает 2 аргумента - имя переменной и свойство(3 - 'important')

boxElement.style.setProperty('--border-color' , 'blue' , '!important')

//MAtches - проверка на тэг

document.addEventListener('click' , (event) => {
    if(event.target.matches('div')){
        event.preventDefault()
    }
})