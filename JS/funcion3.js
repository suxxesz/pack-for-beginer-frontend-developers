function checkNumbers(age) {
    if ( typeof age !== 'number') {
        return 'Введите число!';
    }

    if (age < 1 || age > 125) {
        return 'Такого возраста не может быть!';
    }
    if (age < 18) {
        return ' несовершеннолетний.';
    }

    return 'совершеннолетний.';
}
console.log(checkNumbers(0));

console.log(checkNumbers(17));
console.log(checkNumbers(18));
console.log(checkNumbers(25));
console.log(checkNumbers(130));
console.log(checkNumbers('string'));
console.log(checkNumbers(-5));
console.log(checkNumbers(NaN));

//Итак, значение return прерывает выполнение функции и возвращает значение в то место, откуда была вызвана функция.
//Если return не указан, то функция вернет undefined.
//Если return указан без значения, то функция также вернет undefined.