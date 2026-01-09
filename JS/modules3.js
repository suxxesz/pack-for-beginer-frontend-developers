let data = {
    name: 'Andrew',
    isAdmin: true,
}
const error = 'Ошибка сервера'
const fetchUserData =  async () => {
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            const randomNum = Math.random() > 0.5

        if(randomNum) {
            resolve(data)
        }
        else{
            reject('Ошибка сервера')
        }
        } , 2000)
    })
}
fetchUserData()
    .then((data) => console.log('Успешно полученны данные:' , data))
    .catch((error) => console.error('Произошла оишбка:' , error))