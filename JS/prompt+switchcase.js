const age = +prompt("Сколько вам лет?", 18);
switch (age) {
  case 0:
    console.log('Возраст не может быть 0!');
    break;
    case 18:
    alert('Вам 18 лет!');
    console.log(`Пользователю наврядли ${age}, но он ввел это значение!`);
    break;
    default:
    console.log(`Ваш возраст: ${age}`);
    break;
}