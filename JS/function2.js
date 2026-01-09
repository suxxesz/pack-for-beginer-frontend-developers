const message = "Hello, World!"

function myFunction(message = "Default message", count = 1) {
    message = `(((${message})))`
    for (let i = 0; i < count; i++) {
        console.log(message)
    }
}

myFunction(message, 3)//если не записать один изаргументов , то ему присвоится значение Undefined , и он не выполниться
myFunction("World")
myFunction() //если не записать аргументы , то им присвоятся значения по умолчанию из параметров функции
myFunction( undefined, 4) //если не записать первый аргумент , то ему присвоится значение по умолчанию из параметров функции, а второй аргумент выполниться
console.log(message) 
//Также можно выписывать вперед значения по умолчанию для аргументов функции, а потом уже записывать значения для остальных аргументов функциибчтобы много раз не писать undefined
function sumFiveNumbers(
    initial = 0,
    a = 0, 
    b = 0, 
    c = 0, 
    d = 0, 
    e = 0
    ) {
    return initial + a + b + c + d + e;
}
console.log(sumFiveNumbers( 100)); // 100

