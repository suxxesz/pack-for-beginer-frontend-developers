console.log(sum(2, 3))

function sum(a, b) { //a и b - параметры функции
    return a * b 
}
//function declaratrion - объявление функции До ее использования
function multiply(a, b) { //a и b - параметры функции
    return a * b 
}
function multiply(a,b) {
    return a + b
}

console.log(multiply(2, 3)) //2 и 3 - аргументы функции(результатом будет возврат значения из функции)
//Перезаписание функции

function arg() {
    console.log(arguments)
}
console.log(arg(1, 2, 3, 4, 5, 6, 7, 8, 9))//arguments - массивоподобный объект ,который содержит все аргументы функции
//function expression - функциональное выражение(функция как значение)
//function expression - функциональное выражение(функция как значение)
const divide = function(a, b) { //a и b - параметры функции
    return a / b 
}
console.log(divide(6, 3)) //6 и 3 - аргументы функции(результатом будет возврат значения из функции)
//ее нельзя переопределеить или вывести до ее появления(в отличие от function declaration)

const arrowFunc = () => {
    console.log('Привет из стрелочной функции')
}
arrowFunc()//вызов стрелочной функции
//если в функции один параметр,то можно не указывать круглые скобки
const square = x => x * x //если в функции одно действие,то можно не указывать фигурные скобки и return
console.log(square(5)) //25

const f2 = arrowFunc
console.log(f2())
//функции-колбэки - функции,которые передаются в другую функцию как аргумент и вызываются внутри этой функции
function processUserInput(exampleCallback , userName) {
    exampleCallback()
    console.log('Обработка ввода пользователя')
    userName()
}
const f3 = () => {
    console.log('Привет из стрелочной функции')
}
const f1 = () => {
    console.log('Имя пользователя')
}
processUserInput(
     () => {console.log('Привет из стрелочной функции')},
        f1  
)
//функция как результат функции
const validateUserAccess = (hasAccess) => hasAccess 
    ? () => console.log('Доступ разрешен') 
    : () => console.log('Доступ запрещен')

const accessMessage = validateUserAccess(true)

accessMessage()