'use strict'
//переменная не может начинаться с цифры , но ее можно использовать , как и знак $
//обычно переменные обьявляются в camelCase нотации,а также стиль где все слова написаны в верхнем регистре а слова разделяются _
//cначала переменная обьявляется,а потом с ней выполняются определенные действия.
let x = '5'

//1.String
//опратор присваивания - =.
x = 'привет' //-cтрока str
console.log(x)
//2.Number
//Константу нельзя изменить
const y = 1
console.log(y)
//переменная вар в соверменном JS  не используется
var ex = 1, ix = 2

const name = 'Кирилл'
const admin = name
//при строгом режиме необходимо обьявлять переменные с ключевым словом,иначе будет выдана ошибка 
age = 1

const greting ='Привет'

let message = `${greting}, ${name}!` // интерполяция строк
//3.bignumber
console.log(990000000000091n + 1n) 
//значение bigNum нужно для очень больших чисел , если не использовать этот тип данных сложение не будет кореектным либо произойдет ошибка
const numbeEx = 1_000_000

//4.null - значения нету , но оно не присвоено 
let data = null
console.log(data)
//5.undefined - значение не присвоено
let userId
console.log(userId)
//6.object - создает обьект , в котором хрнаяться сложные типы данных
const fio = {
    name: 'Oleg',
    age: 28,
    isDeveloper: true,
}
//7.typeof - проверка типов данных,typeof null возвращает тип object ,это надо запомнить 
сonsole.log(
    typeof name
)
//8. Преобразование типов -явное и неявное
const num1 = 112
const num2 = '112'
const result = num1+num2
console.log(result)
console.log(typeof result)//явное , тоесть сложение str И int
console.log('16' / '8')//неявное, в результате будет выдан тип данных number
//9.Преобразование в строки String (в консоли фиолетовым обозначаются числа, а белым  - строки )
const age1 = 6
console.log(age1)
console.log(String(age1))
const ob1 = {
    name: 'Саня'
}

console.log ( String(ob1))
//10.Преобразование в числа Number
const name3 = '7'
console.log(Number(name3))
//11.Преобразование в Boolean(0,null, undefined , NaN - false, остальные true!)
console.log(Boolean(0))
console.log(Boolean(-1))
//12,Преобразование в Boolean строк(если пустая строка -false , если строка со значением 0 б то все равно значение будет равно true)
console.log(Boolean('100'))
console.log(Boolean(''))
console.log(Boolean('Андрюха'))
console.log(Boolean('0'))
//2.ОБЬЕКТЫ
//2.1Обьект - это неупорядоченный набор свойств(ключ-значение)(свойства нельзя назывыашь словами < используемыми в JS и все значениея записываются как строки)
const user = {
    name: 'Кирилл',
    age: 30,
    isAdmin: true,
    "login data": 'user123',
    getData: () => {//функция в обьекте называется методом!!!
        return `${user.name}, ${user.age}`
    }
}
const newObj = new Object() //создание обьекта через конструктор
//2.2 Доступ к свойствам обьекта
console.log(user.name) //через точку
console.log(user['login data']) //через квадратные скобки если в имени свойства есть пробелы
user.getData()//вызов метода обьекта(если в записи есть пробел  то нужно использовать квадратные скобки)
//2,3 Добавление к обьекту элемента
const newObjectexpasmple = {}
newObjectexpasmple.name = "Вася"
newObjectexpasmple.age = 25 
newObjectexpasmple.isDeveloper = true
delete newObjectexpasmple.age //удаление свойства обьекта
//переопредление свойства обьекта возможно , даже если обьект объявлен через const
//2.5 Сокращенное определение свойств обькта 
const xx = 10.00
const yy = 20.00

const coord = {
    'date of registration':xx,
    'time':yy
}
let name1 = 'Кирилл'
let age2 = 30
const user2 = {name1,age2,}

const propName = prompt('Введите название свойства')
const propValue = prompt(`Введите значение свойства ${propName}`)

const obj = {
    [propName]: propValue//Использование квадратных скобок для динамического создания свойств обьекта
    //,чтобы использовать значение переменной в качестве имени свойства
}
console.log(obj)
//2.6 Проверка существования свойства в обьекте через цикл 
const obj2 = {
    name: 'Кирилл',
    age: 30,
}
console.log('age2' in user2) //проверка через оператор in(возвращает true или false)
for (let key in obj2) {
    console.log(obj2) //перебор всех свойств обьекта через цикл for in
    console.log(obj2[key]) //вывод значений всех свойств обьекта
}