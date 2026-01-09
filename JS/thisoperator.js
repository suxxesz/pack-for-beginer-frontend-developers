const user = {
    name: 'Alex',
    age: 19,
    isHasCar: true,
        logUSer: function() {//При обращении с помощью this  к стрелочным функциям теряется смысл контекстаи он будет указывать на глобальный контекст 
            console.log('Данные пользователя', this)
            console.log('Имя пользователя', this.name)
},
//лучше всего использовать запись функции в обьекте при использовании this c помощью example:() {} 
    adress: {
    city: 'Moscow',
    isDeveloper: true,
    nameOfCOmpany: 'VK',
    logInnerThis: function() {
        console.log('This в теле метода обьекта adress', this)
    },
  },
}
user.isHasCar()
//2.Проверка получения результата с помощью this
const user1 = {name:'Толик'}
const user2 = {name:'Андрюха'}

const logInfo = () => {
    console.log('this:', this)
    console.log('this.name:', this.name)//так функция в консоли укажет значения глобальной страницы при this , а this.name укажет пустую строку
}

user1.logName = logInfo
user1.logName = logInfo

user1.logName()
user2.logInfo()