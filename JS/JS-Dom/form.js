//Обращение ко всем элементам форм

console.log(`Все элементы <form> на странице ` , document.forms)

const formElement = document.forms[0]

console.log(formElement.elements) // коллекция элементов формы

//получаени элементов формы по аотрибуту name

console.log(formElement.elements.login , formElement.elements.password)

//Случай с checkbox


console.log('Checkbox(кнопка выбора пола)',formElement.elements.gender)

//ПОлезный метод form - возвращает ссылку , к которой был привязан элемент

console.log('К какой форме относиться этот элемент:' , formElement.elements.login.form)

//Чтобы привязать элемент к какой либо форма нужно использовать аттрибут form и в значении указать айди формы

//2.Програмное добавление текста в элемент формы , состояние и значения

formElement.elements.login.value = 'Введите имя'

//3.Состояние checkend
//ДЛя radio лучше всего выставлять аттрибут value для читаемости и понятности

confirm.log('Выбран ли мужской пол?' , genderRadios[0].checked)
confirm.log('Выбран ли женский пол?' , genderRadios[1].checked)

//Програмное переопределние radio

 genderRadios[0].checkend = true

 //or

 genderRadios.value = 'Мужской'

//checkbox

console.log(checkboxElement.checked)

//4Управление элементом select
const citySelectElement = formElement.city

//Текущий выбранный option

console.log('Выбранный город:' , citySelectElement.value)

console.log(':' , citySelectElement.options)
console.log('Индекс элемента:' , citySelectElement.selectedIndex)


//ПРограмная смена селекта

citySelectElement.value = 'Киев'

//4.1 select multiple

//Чтобы получить выбранные опциии , нужно использовать метод:

console.log('Выбранные элементы:' , citySelectElement.selectedOptions)