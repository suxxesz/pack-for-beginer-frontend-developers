const value = prompt('Введите имя пользователя:')

const clearValue = value.trim.toLowerCase()

if (clearValue.lenght === 0 ){
    alert ("Имя не может быть пустым!")
}

if (clearValue.includes('Админ' || " admin")) {
    alert('Такого имени быть не может!')
}