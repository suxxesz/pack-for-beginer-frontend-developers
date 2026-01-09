//5.Деструктуризация обьектов - легкое переформатирование обьектов в переменную с помощью фигурных скобок {}
const user = {
    name: 'Савелий',
    age: 28,
    isDeveloper: true,
}
//переменна {значение,значение,значение} = название обьекта
const {name, age, isDeveloper} = user //Синтаксис деструктуризации
console.log("Имя:", name)
console.log("Возраст:", age)
console.log("Является ли админом:", isDeveloper)
//пример для чего нужна деструктуризация 
const logAdress = (addres) => {
    const {city, street, houseNumber,appartamentNUmber} = addres
    console.log(`
        Adress:
        г. ${city}, ул. ${street}, д.
        ${houseNumber}, кв. ${appartamentNUmber ?? "Живет в частном доме"}`
    )
}
logAdress({
    city: 'Moscow',
    street: 'Ломоносова',
    houseNumber: '61',
    //appartamentNUmber: -не указан
})
//c помошью деструктуризации , этот код не будет ломаться из - за отстутсвия строгой последовательности записи аргументов функции!!!

//6.Деструктуризация с переименованием
const userName = {
    name: 'Саня'
}
const admin = {
    name: 'Олег'
}
const {name: defaultUserNAme} = userName 
const {name: adminName} = admin //Без указания переименования выдаст ошибку и код прекратит выполнение
//7.Значение деструктуризации по умолчанию
const{city = 'город не указан'} = user
console.log('Город:', city)//Сначала идет переименование, потом задание значения по умолчанию

//8.Дополнительная информация
const infoAboutDeveloper = (info) => {
    const {name,age,city, ...otherInfo} = info//Писать ...otherInfo в конце
    console.log(
        `Имя:${name},
        Возрась:${age},
        Город:${сity}`
    )
    console.log('Дополнительная информация:', ...otherInfo)
}
logUser({
    name: 'Савелий',
    age: 28,
    city: 'Moscow',
    isDeveloper: true,
    nameOfCOmpany: 'VK',
})
//9. Проверка ключа/знгачения в массиве
const obj9 = {name: 'Oleg' , age: 23}
console.log('name' in obj9)