//1. Копирование обьектов(2 способа)
const obj1 = {
    name: 'Саня'
}
const obj2 = Object.assign( {age: 10}, obj1)//Object assign (в пустые фигруные скобки записываются те значения обьектов , которые мы хотим добавить)
//а во второе значение мы добавляем тот обьект , который мы хотим копировать
console.log("obj1:" , obj1)
console.log("obj2:", obj2)

const obj3 = {
    name: 'Саня'
}
const obj4 = { ...obj3}//Spread operator - короткий способ копировать элементы обьекта делая исходный обьект независимым

console.log("obj1:" , obj3)
console.log("obj2:", obj4)
//3. Обьединение обьектов
const obj5 = {
    name: 'Savva'
}
const obj6 = {
    age: 16
}
const obj7 = {
    name: "Максон"//ПРи обьекдинении если значения повторно встречаются , запишется то , которое было написано раньше ,в этом случае это значение вернется
}
    const userDataSumm = Object.assign({}, obj5 , obj6 , obj7)//Оператор Object.assign может обьединять значения обьектво
    const userDataSummElse = Object.assign({}, ...obj5 , ...obj6 , ...obj7)//Оператор Object.assign может обьединять значения обьектво
/*Обьединять обьекты в обьекте можно либо через свои "костыли " либо через  библиотеки*/
//4.Цепочки в обьектах
const object1 = {
    name: "Cаня",
    adress: {
        city: 'Moscow'
    }
}
console.log(object1.adress?.city ?? 'Не указана')//Вернет undefined если нету такого значения  
console.log(object1.age?.name ?? 'Не указана')//Оператор ? задает условие при котором если такого значения нет , он вернет undefined и не выдаст ошибку Cant read properties with undefined
//, из-за которой прерывается выполнение всего кода
console.log('Код продолжился')