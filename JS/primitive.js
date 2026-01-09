//1. toFixed = округляет числа (в скобках передается значение, а если ничего не передать то округление будет до целого числа)
const price = 99.99

const roundPrice = price.toFixed(0)//В JS существуют методы, которые в момент написания появляеются, а при выполнении они выключаются из кода

console.log('Округленная цена:', roundPrice)
coтnsole.log(5..toFixed , ' - Округление без переменной через синтаксис с двумя точками')
console.log((5.02).toFixed,  '- округление десятичного числа с опредленным синтаксисом')
//to precision - 
//2. toPrecision = форматирует число с заданным количеством значащих цифр
const num = 123.456
const formattedNum = num.toPrecision(4)
console.log('Форматированное число:', formattedNum) // 123.5

//3. toString = преобразует число (или другой примитив) в строку
const value = 42
const strValue = value.toString(/* от 2 до 36 в довичной системе счисления  */)
console.log('Строковое значение:', strValue) // "42"
console.log(10..toString)

//4. valueOf = возвращает примитивное значение объекта (обычно используется редко)
const objNum = new Number(10)
console.log('Примитивное значение объекта Number:', objNum.valueOf()) // 10

//5. String.prototype.toUpperCase = преобразует строку к верхнему регистру
const text = 'hello'
console.log('Верхний регистр:', text.toUpperCase()) // "HELLO"

//6. String.prototype.toLowerCase = преобразует строку к нижнему регистру
const text2 = 'WORLD'
console.log('Нижний регистр:', text2.toLowerCase()) // "world"

//7. Boolean.prototype.toString = преобразует булевое значение в строку
const bool = true
console.log('Булево значение как строка:', bool.toString()) // "true"




//2 ФУНКЦИЯ Math
console.log('Случаное число :', Math.random)//случаное дробное число
//2.1 модуль числа
console.log(Math.abs(-100))
//2.2 возведение в степень pow
console.log(Math.pow(5 , 2))//1 число передаваеоме в скобках - само число, второе - аргумент степени
//2.3 квадратный и кубический корень
console.log(Math.sqrt(10), Math.cbrt(81))
//2.4 округление вниз (Math.floor)
console.log('Округление вниз:', Math.floor(7.8)) // 7

//2.5 округление вверх (Math.ceil)
console.log('Округление вверх:', Math.ceil(7.2)) // 8

//2.6 округление до ближайшего целого (Math.round)
console.log('Округление до ближайшего:', Math.round(7.5)) // 8

//2.7 минимальное значение из набора (Math.min)
console.log('Минимальное значение:', Math.min(3, 7, -2, 10)) // -2: в случае если это массив необходимо перед название массива добавить ...

//2.8 максимальное значение из набора (Math.max)
console.log('Максимальное значение:', Math.max(3, 7, -2, 10)) // 10

//2.9 синус (Math.sin)
console.log('Синус 90 градусов:', Math.sin(Math.PI / 2)) // 1

//2.10 косинус (Math.cos)
console.log('Косинус 0 градусов:', Math.cos(0)) // 1

//2.11 тангенс (Math.tan)
console.log('Тангенс 45 градусов:', Math.tan(Math.PI / 4)) // ~1

//2.12 арксинус (Math.asin)
console.log('Арксинус 1:', Math.asin(1)) // PI/2

//2.13 арккосинус (Math.acos)
console.log('Арккосинус 1:', Math.acos(1)) // 0

//2.14 арктангенс (Math.atan)
console.log('Арктангенс 1:', Math.atan(1)) // PI/4

//2.15 натуральный логарифм (Math.log)
console.log('Натуральный логарифм 10:', Math.log(10))

//2.16 десятичный логарифм (Math.log10)
console.log('Десятичный логарифм 100:', Math.log10(100)) // 2

//2.17 экспонента (Math.exp)
console.log('Экспонента 2:', Math.exp(2))

//2.18 константы Math.PI, Math.E
console.log('Число Пи:', Math.PI)
console.log('Число Эйлера:', Math.E)