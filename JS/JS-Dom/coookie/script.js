

console.log(document.cookie)
//Пример записи coookie

document.cookie = 'username=Alek'

//Случай с спецсимволами

document.cookie = `${encodeURIComponent('date of birth')}=${encodeURIComponent('february , 4 , 1996')}`

const deleteCookie = (name) => {
    setCookie(name , '' ,  {'max-age' : -1})
}


const getCookie = (name) => {
    for(const entryStr of document.cookie.split('; ')) {
        const [entryName , entryValue] = entryStr.split('=')
    }

    if(decodeURIComponent(entryName) === name){
        return entryValue
    }
}

console.log('username' , getCookie('username'))

console.log('date of birth' , getCookie('date of birth'))

//2.LocalStorage и sessionStorage - данные сохраняются и привязаны к одному домену , не управляется сервером и принадлежит чисто фронтендеру , количест во и оьем записей не больше 5мб
//LocalStorage  - данные не имеют срока давности  , а sessionStorage в рамках текущей активной вкладки

console.log(localStorage)
console.log(sessionStorage)

sessionStorage.setItem('username' , 'alex') //только строки

sessionStorage.setItem('user' , 
    JSON.stringify({
        name:'Max' , 
        age: 100,
        isDeveloper:true ,
    })
)

sessionStorage.getItem('username')

sessionStorage.removeItem('username') //удаляет данные по ключу

sessionStorage.clear()