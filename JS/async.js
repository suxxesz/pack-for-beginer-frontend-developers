//1. Js - однопоточный язык програмирования , тоесть он выполняет действие одно за другим(1 операция за раз)
const wait = (ms , callback) => {
    setTimeout(callback, ms)
}
console.log(1)
wait(5000 , () => console.log(2))
console.log(3)
//Event Loop - Событийный цикл позволяет выполнятьт асинхронный код без блокировки основного
//2.Колбэки - функции
const makeRequest = (url ,onSuccess) => {}
const sellerId = 154

makeRequest(`${sellerId}` , (seller) => {
    const firstProductId = seller.productId[0]

    makeRequest(`$firstProductId` , (product) => {
        const firstReviewId = product.reviewId[0]

        makeRequest(`${firstReviewId}` , (review) => {
            const authorname = review.author.name
        })
    })

})
//3. Промисы - специальный обьект-надстройка для работы с асинхронным кодом и имеет три состояния:
/*pending - ожидание
fullfilled - Выполнено успешно получен результат
rejected - ошибка
а также методы:
then() - обрабатывает fullfilled состояние
catch() - обрабатывает rejected состояние */ 
//Синтаксис промисов - это новый класс в который передается колбэк функция с 2 параметрами - fulfill(resolve) и reject
const promise = new Promise((fulfill , reject) => {
    console.log('Начало, сотсояние pending')

    setTimeOut(() => {
        if(Math.rendom > 0.5){
            fulfill('Ура , сотояние fullfilled')
        }
        else {
            reject('Увы , состояние reject')
        }
    } , 3000)
})
//обращение к промису через then() , catch(), finnaly().
promise
    .then((successData) => {
        console.log('Уcпех!, полученные данные: ' , successData)
    })
    .catch((errorData) => {
        console.log('Ошибка,полученные данные:' , errorData)
    })
    .finally(() => {
        console.log('Это сообщение выведеться в любом случае')
    })
    //или можно сократить данный код , использовав в методе then через запятую метод catch
promise
    .then((success) => {//then можно использовать сколько угодно
        console.log('Успех!' , success)
    },
    (error) => {
        console.log('Провал' , error)
    }
)
    .finally(() => {
        console.log('Это сообщение выведеться в любом случае')
})
//3. async - гарантирует что функция вернет промис
const getSmth = async () => {}


async function name(params) {
    return params
}
name('Антон') // перед вызовом функций с async нужно их вызывать даже если у них нету параметров
    .then((somehting) => {
        console.log(somehting)
    })
    //4. await - оператор, который можно использовать только внутри async-функции
    // - "приостанавливает" выполнение текущей async-функции до завершения промиса
    // - НЕ блокирует основной поток/событийный цикл (другие задачи продолжают выполняться)
    // - удобно для работы с последовательными асинхронными операциями
    // - для обработки ошибок используется try/catch
    // - для параллельного выполнения предпочтительно стартовать промисы без await и затем await Promise.all

    // Утилитарная функция: возвращает промис, который резолвится через ms с переданным значением
    const delay = (ms, value) => new Promise(resolve => {
        setTimeout(() => resolve(value), ms)
    })

    // Простой пример: await внутри async-функции
    async function exampleAwaitSimple() {
        console.log('Начало simple')
        const a = await delay(500, 'результат A') // выполнение этой функции приостановлено, пока задержка не завершится
        console.log('После A:', a)
        const b = await delay(300, 'результат B')
        console.log('После B:', b)
        console.log('Конец simple')
    }
    exampleAwaitSimple()

    // Обработка ошибок с try/catch
    const failAfter = (ms) => new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Неудача после ' + ms + 'ms')), ms)
    })

    async function exampleAwaitWithError() {
        try {
            console.log('Начало error example')
            const res = await failAfter(400)
            console.log('Это не выполнится', res)
        } catch (err) {
            console.log('Поймали ошибку:', err.message)
        } finally {
            console.log('finally блок выполнится всегда')
        }
    }
    exampleAwaitWithError()

    // Последовательное vs параллельное выполнение
    async function sequentialVsParallel() {
        console.log('--- Последовательно ---')
        const start1 = Date.now()
        // выполняются одна за другой — суммарное время ~1000ms
        const r1 = await delay(400, 'r1')
        const r2 = await delay(600, 'r2')
        console.log('Результаты последовательные:', r1, r2, 'время:', Date.now() - start1, 'ms')

        console.log('--- Параллельно ---')
        const start2 = Date.now()
        // стартуем промисы одновременно
        const p1 = delay(400, 'p1')
        const p2 = delay(600, 'p2')
        // ожидаем оба сразу — суммарное время ~600ms (максимум из задержек)
        const [pr1, pr2] = await Promise.all([p1, p2])
        console.log('Результаты параллельные:', pr1, pr2, 'время:', Date.now() - start2, 'ms')
    }
    sequentialVsParallel()

    // Важное замечание:
    // - await работает только с "thenable" значениями (обычные значения проходят мгновенно).
    // - если нужно выполнять несколько независимых задач параллельно — не ставьте await по очереди, используйте Promise.all.
    // Чтобы await работал , необходимо в разметке подключение файла указывать tipe =' module'