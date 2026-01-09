function myFunction() {
  console.log("Hello, World!")
  //const message--- область видимости - внутри функции ограничена , если вызвать пременную вне функции,будет ошибка
}
myFunction();

const message1 = "Hello, World!"

function myFunction1() {
  console.log(message1) // "Hello, World!"
  console.log("Hello, World!")
  //Локальная область видимости(локальная зона видимости) - это область видимости переменных, объявленных внутри функции или фигурных скобок {}. +
  // Такие переменные доступны только внутри этой функции или блока кода.
  const message1 = "Hello, World! from function"
  //если переменная объявлена внутри функции,то область видимости внутри функции,у функции свои переменные
}

myFunction1();
console.log(message1) 

//аргументы и параметры функции
function logMassage(message,count = 1) { //message - параметр функции
    for (let i = 0; i < count; i++) {
        console.log(message)
    }
}
logMassage("Hello", 3) // "Hello" - аргумент функции, 3 - аргумент функции
logMassage("World", 2) // "World" - аргумент функции, 2 - аргумент функции
logMassage("!", 4) // "!" - аргумент функции, 4 - аргумент функции

//Возврат значения из функции
function sum(a, b) { //a и b - параметры функции
    return a + b //возврат значения из функции
    console.log("Этот лог не выполнится,так как стоит return") //не выполнится,так как стоит return(прерывает дальнейшее выполнение функции)
}
const result = sum(2, 3) //2 и 3 - аргументы функции(результатом будет возврат значения из функции)