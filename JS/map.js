//1. Перебор объекта

const obj = { a: 1, b: 2, c: 3 };

// Object.keys - массив ключей
Object.keys(obj).forEach(key => {
    console.log('key:', key); // a, b, c
});

// Object.values - массив значений
Object.values(obj).forEach(value => {
    console.log('value:', value); // 1, 2, 3
});

// Object.entries - массив пар [ключ, значение]
Object.entries(obj).forEach(([key, value]) => {
    console.log('entry:', key, value); // a 1, b 2, c 3
});

// for...in - перебор всех перечисляемых свойств объекта
for (let key in obj) {
    if (obj.hasOwnProperty(key)) { // проверка на собственное свойство
        console.log('for...in:', key, obj[key]);
    }
}

//2. Коллекции Map

const map = new Map();
map.set('x', 10);// добавление элементов
map.set('y', 20);

// Методы Map
console.log(map.get('x')); // получение значения по ключу, 10
console.log(map.has('y')); // проверка наличия ключа, true
map.delete('x');// удаление элемента по ключу
console.log(map.size); // 1
// map.clear() // очистка всей коллекции
// Перебор Map
map.forEach((value, key) => {
    console.log('Map forEach:', key, value);
});
//  c помощью keys , values , entries
for (let key of map.keys()) {// перебор ключей
    console.log('Map keys:', key);
}
for (let value of map.values()) {// перебор значений
    console.log('Map values:', value);
}
for (let [key, value] of map.entries()) {
    console.log('Map entries:', key, value);
}
// Или с помощью for...of
for (let [key, value] of map) {// перебор пар [ключ, значение]
    console.log('Map for...of:', key, value);
}
// 3. Преобразование из обьеета в Map и обратно
const onj2 = { a: 1, b: 2 };
const map2 = new Map(Object.entries(onj2)); // из объекта в Map
console.log(map2.get('a')); // 1
const obj3 = Object.fromEntries(map2); // из Map в объект
console.log(obj3); // { a: 1, b: 2 }

//4. Коллекции Set - множество уникальных значений (без ключей) 
//Удалчяет дублирующиеся значения и хранит только уникальные
const set = new Set([1, 2, 3, 2]);

// Методы Set
set.add(4);
set.delete(1);
console.log(set.has(2)); // true
console.log(set.size); // 3

// Перебор Set
set.forEach(value => {
    console.log('Set forEach:', value);
});
for (let value of set) {
    console.log('Set for...of:', value);
}

