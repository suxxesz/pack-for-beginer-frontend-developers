//JSON формат (JavaScript Object Notation) - отдельный текстовый формат для хранения и передачи данных, основанный на синтаксисе JavaScript обьектов 
/*Правила JSON:
1.json формат строиться на основе обьекта JS , хранит  числовые , булевые , строчные и null типы данных(undefined.function, не поддерживается,)
2. В json формате запись всех ключей и всего текста происходит в кавычках
3. ВИсячие запятые запрещены
-Может начинаться как и с фигурных скобок, так и с квадратных , тк массив это тот же самый обьект и запись будет валидной*/

const names = {
        id: Math.floor(Math.random() * 10000),
        name: names[Math.floor(Math.random() * names.length)],
        age: Math.floor(Math.random() * 60) + 18,
        city: cities[Math.floor(Math.random() * cities.length)],
        isActive: Math.random() > 0.5
}
const jsonString = JSON.stringify(names) //преобразование обьекта JS в JSON строку,имеет ограничения по свойствам в качестве функций со значениями и не будет их учитывать
console.log(jsonString)
const parsedObj = JSON.parse(jsonString) //преобразование JSON строки в обьект JS, если строка не валидна,будет ошибка(SyntaxError)
console.log(parsedObj)