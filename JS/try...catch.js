//1. синтаксис try....catch --- пробует код в фигурных скобках try , a в случае ошибки выполняет указанный код в catch
console.log('Нaчало кода...')
try{
    const names = undefined
    names.foreach((name) => {
    console.log('Name:' , name)   
})

console.log('2') // этот код не выполниться , тк при возникновении ошибки код прекращает работу и переходит к условию catch

} catch (error){
    console.log('Возникла ошибка:', error)
}

console.log('Конец кода')
//2.При синтаксически не вылидных ошибках код вовсе не выполниться , даже если есть try...catch(ошибки парсинга)
//3.Если в коде есть асинхронный код(async, setTimeout , setInterval и т п) и возникнет ошибка, то try...catch не сработает
// способ 1: try/catch внутри колбэка setTimeout
setTimeout(() => {
    try {
        const x = undefined;
        x.foo(); // вызовет ошибку
    } catch (err) {
        console.log('Ошибка в setTimeout поймана (локально):', err);
    }
}, 100);

// способ 2: проброс через Promise и ловля через .catch
new Promise((resolve, reject) => {
    setTimeout(() => {
        try {
            const y = null;
            y.bar();
            resolve();
        } catch (err) {
            reject(err);
        }
    }, 200);
}).catch(err => {
    console.log('Ошибка в setTimeout поймана через Promise.catch:', err);
});
//3.error объект содержит информацию об ошибке в 3 свойствах
try {
    nonExistentFunction(); // вызовет ошибку
} catch (error) {
    console.log('Сообщение об ошибке:', error.message);
    console.log('Имя ошибки:', error.name);
    console.log('Стек вызовов:', error.stack);
}
//4. throw - позволяет вручную генерировать ошибки
try {
const userJSON = 
'{"name": "Alice", "age": 30}'
    const user = JSON.parse(userJSON);
    const {name , age} = user;
    if (!name || !age) {
        const errorMessage = 'Некорректные данные пользователя: отсутствует имя или возраст.';
        throw new Error(errorMessage);/*Всегда при создании кастомных ошибкок используйте конструктор new Error*/
    }
}
 catch (error) {
    console.log('Ошибка при обработке данных пользователя:', error.message);
}
//5. finally - блок кода , который выполнится в любом случае , произошла ошибка или нет
try {
    console.log('Попытка выполнить код...');
    // Код, который может вызвать ошибку
} catch (error) {
    console.log('Обработка ошибки:', error);
} finally {
    console.log('Этот блок выполниться в любом случае.');
}