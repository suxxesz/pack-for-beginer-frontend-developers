const userAge = +prompt("Enter your age:");
if (userAge === 0 || isNaN(userAge)) {
    alert('Не дури меня!Введите допустимое значение.');
    console.log('Возраст: ' + userAge + ' ! Не дури меня!Введите допустимое значение.');
}
 else if (userAge >= 18) {
    alert("добро пожаловать.");
    console.log('Возраст: ' + userAge + ' ! Добро пожаловать на мой веб-проект! ');
} else {
    alert("Вы несовершеннолетний, вход запрещен.");
    console.log('Возраст: ' + userAge + ' ! Вы несовершеннолетний, вход запрещен.');
}