const userData = prompt('Вddедите ваш возраст:')
switch(userData) {
    case userData = !typeOf('number') || userData == '' || userData == null:{
        alert('Не дури меня!Введите допустимое значение.');
        console.log('Возраст: ' + userData + ' ! Не дури меня!Введите допустимое значение.');
        break;
    }
    case userData < 18:{
      console.warn('Возраст: ' + userData + ' ! Вы несовершеннолетний, вход запрещен.');
      alert("Вы несовершеннолетний, вход запрещен.");
      break;
    }
    case userData >= 18:{
        console.log('Возраст: ' + userData + ' ! Добро пожаловать на мой веб-проект! ');
        alert("добро пожаловать.");
        break;
    }
    default:{
        alert('Не дури меня!Введите допустимое значение.');
        console.log('Возраст: ' + userData + ' ! Не дури меня!Введите допустимое значение.');
    }
}

