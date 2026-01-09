const arr = [
    'ПРивет',true,100,{
        name:'кирилл',
        age: 10,
    },
    () => console.log('Бу!')
    [1,1,33,1],
]
//или
const arr2 = new Array()

console.log(arr,arr2)
console.log('Typeof массива:',typeof arr)//при проверке типа данных массива выдаст обьект
//2. ОБращение к эл.массива
console.log(arr[0])
console.log(arr[3].age)//обращение к элементу обьекта в массиве
arr[4]()//обращение к функции
console.log(arr[5][1])//Обращение к элементу массива в массиве
//2.1 получение последнего элемента массива с помощью length

console.log(arr(arr.length - 1))    

console.log(arr.at(-1))
//3.Изменение элемента массива
arr[0] = 'Welcome to Coddy!' 
arr[6] = [true]++ // добавление элемента в массив
arr[101] = 100// к массиву добавиться 101 элемент , из которых 92 элеменда буду пустыми (empty)
console.log(arr[0])//Несмотря на переменную const , элементы в массиве можно менять
console.log(arr)

//4.добавление элементов в начало или конец массива 
const letters = ['B','C', 'D',]

letters.push('E','F')//Добавление элемента в конец строки
letters.unshift('A')//добавление элемента в начало массива
//5.Удаление элементов с начала и конца
letters.pop//удаление элемента с конца
letters.shift//удалине элемента сначала

//6.Преобразование массива к строке
console.log(letters.toString)   
//or
console.log(letters.join(', '))//в скобка указывается строка , которая будет  разделять приведенные элементы к строке

//также метод join используют в синергии с методом split
const stringInArray = 'Один два Три четыре Пять'

console.log(
    stringInArray.split(', ').join(', ')//прерватили:из строки в массив и обратно в строку
)
//7.Копирование и обьединение элементов массивов
const letter = [1, 2, 3,]
const letter2 = letter.slice(0)//вырезает из массива определенный элемент и копирует
const letter3 = [...letter]//Spread оператор коипрует все содержимое массива и добавляет в другой массив
const letter4 = [...letter, ...letter2 ]
//7.1Обьединение массивов с помощью concat
let letter5 = letter4.concat(letter2,letter3)
//8.Сравнение обьектов(напрямую их сравнивать нельзя ,  всегда будет выдавать значение false) и проврека на массив
function compareArrayLength(arrA, arrB) {
    if(arrA.lenth !== arrB.length){
        return false
    }
    for(i = 0 ; i < arrA.length ; i++) {
        const value1 = arrA[i]
        const value2 = arrB[i]
    }
    const areValuesArray = 
        Array.isArray(value1) && Array.isArray(value2)

        if(areValuesArray){
            if(!compareArrayLength(value1,value2)){
                return false
            }
            else{
            }
        }
        if (value1 !== value2){
            return false
        }
        return true
}
// 9. Перебор элементов массива

// forEach - выполняет функцию для каждого элемента массива
letters.forEach((item, index) => {
    console.log(`Элемент ${index}: ${item}`);
});

// map - создает новый массив, применяя функцию к каждому элементу
const upperLetters = letters.map(letter => letter.toUpperCase());
console.log(upperLetters);

// filter - создает новый массив только с элементами, прошедшими проверку
const filteredLetters = letters.filter(letter => letter !== 'A');
console.log(filteredLetters);

// find - возвращает первый элемент, удовлетворяющий условию
const foundLetter = letters.find(letter => letter === 'C');
console.log(foundLetter);

// findIndex - возвращает индекс первого подходящего элемента для непримитивных типов данных
const foundIndex = letters.findIndex(letter => letter === 'C');
console.log(foundIndex);

// some - проверяет, есть ли хотя бы один элемент, удовлетворяющий условию
const hasC = letters.some(letter => letter === 'C');
console.log(hasC);

// every - проверяет, все ли элементы удовлетворяют условию
const allAreStrings = letters.every(letter => typeof letter === 'string');
console.log(allAreStrings);

// reduce - сводит массив к одному значению
const sum = [1, 2, 3, 4].reduce((acc, curr) => acc + curr, 0);
console.log(sum);

// 10. Поиск и изменение элементов

// indexOf - возвращает индекс первого найденного элемента
console.log(letters.indexOf('C'));

// lastIndexOf - возвращает индекс последнего найденного элемента
console.log(letters.lastIndexOf('C'));

// includes - проверяет, есть ли элемент в массиве
console.log(letters.includes('D'));

// 11. Изменение структуры массива

// splice - добавляет/удаляет элементы в массиве
letters.splice(2, 1, 'Z'); // удаляет 1 элемент с индекса 2 и вставляет 'Z'
console.log(letters);

// slice - возвращает новый массив, содержащий часть исходного
const sliced = letters.slice(1, 3); // элементы с индекса 1 до 3 (не включая 3)
console.log(sliced);

// reverse - меняет порядок элементов на обратный
letters.reverse();
console.log(letters);

// sort - сортирует элементы массива
letters.sort(); // по умолчанию сортирует как строки
console.log(letters);

// 12. Массивы и объекты

// flat - "разглаживает" вложенные массивы
const nested = [1, [2, [3, 4]]];
console.log(nested.flat()); // [1, 2, [3, 4]]
console.log(nested.flat(2)); // [1, 2, 3, 4]

// flatMap - сначала применяет функцию, потом "разглаживает" результат
const numbers = [1, 2, 3];
console.log(numbers.flatMap(n => [n, n * 2])); // [1, 2, 2, 4, 3, 6]

// 13. Заполнение и создание массивов

// fill - заполняет массив одним значением
const filled = new Array(5).fill(0);
console.log(filled);

// Array.from - создает массив из объекта или по функции
const arrFrom = Array.from('hello');
console.log(arrFrom); // ['h', 'e', 'l', 'l', 'o']

const arrFromFunc = Array.from({ length: 5 }, (_, i) => i * 2);
console.log(arrFromFunc); // [0, 2, 4, 6, 8]

// 14. Проверка на массив

console.log(Array.isArray(letters)); // true

// 15. Копирование и преобразование

// toReversed, toSorted, toSpliced (новые методы, не изменяют исходный массив)
const reversed = letters.toReversed();
console.log(reversed);

const sorted = letters.toSorted();
console.log(sorted);

const spliced = letters.toSpliced(1, 2, 'X');
console.log(spliced);

// 16. Итераторы

// entries - возвращает итератор пар [индекс, значение]
for (const [index, value] of letters.entries()) {
    console.log(index, value);
}

// keys - возвращает итератор индексов
for (const key of letters.keys()) {
    console.log(key);
}

// values - возвращает итератор значений
for (const value of letters.values()) {
    console.log(value);
}
/*
Методы для работы с элементами массивов, содержащих непримитивные типы данных (объекты, функции, массивы):

1. find, findIndex(findLastIndex), filter, some, every — можно использовать для поиска/фильтрации по свойствам объектов:
*/
const users = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
    { name: 'Charlie', age: 25 }
];

// Найти пользователя по имени
const user = users.find(u => u.name === 'Bob');
console.log(user);

// Отфильтровать пользователей по возрасту
const youngUsers = users.filter(u => u.age < 30);
console.log(youngUsers);

// Проверить, есть ли пользователь с определённым именем
const hasAlice = users.some(u => u.name === 'Alice');
console.log(hasAlice);

// Проверить, все ли пользователи старше 20
const allOlderThan20 = users.every(u => u.age > 20);
console.log(allOlderThan20);

/*
2. map — позволяет преобразовать объекты, например, получить массив имён:
*/
const names = users.map(u => u.name);
console.log(names);

/*
3. reduce — можно использовать для агрегации данных из объектов:
*/
const totalAge = users.reduce((sum, u) => sum + u.age, 0);
console.log(totalAge);

/*
4. Для массивов внутри массива — можно применять методы к вложенным массивам:
*/
const arrOfArrs = [[1, 2], [3, 4], [5, 6]];
const flattened = arrOfArrs.flat();
console.log(flattened);

/*
5. Для функций внутри массива — можно вызвать их через перебор:
*/
const mixed = [
    () => 'Hello',
    () => 'World'
];
mixed.forEach(fn => console.log(fn()));

/*
6. Для объектов — можно изменять их свойства напрямую через перебор:
*/
users.forEach(u => u.active = true);
console.log(users);
//--Деструктуризация массивов
const rgb = [255, 100, 80]
const [red, green, blue] = rgb
console.log(red, green, blue)

