//locationApi
console.log(window.location)

setTimeout(() => {
    window.location.reload() //програмная перезагрузка сервера
    window.location.assign('/catalog.html')
    window.location.replace('/catalog.html') //не сохраняет появление в истории браузера
    window.location.href = './calatlog.html' //также не сохраняет в браузере предыдущуюю открытую страницу , но с помощью хитрости можно это исправить
}, 3000);

document.addEventListener('click' , () => {
    if(event.target.href){
        event.preventDefault()

        window.location.href = event.target.href //таким образом мы сохраняем в истории браузера страницу и можем обратно вернутьсяна нее
    }
})
//historyAPI
console.log(window.history) //в length храниться информация о дейвствиях перед и открытием вкладки
//методы history

document.addEventListener('click' , () => {
    window.history.back()
})
document.addEventListener('click' , () => {
    window.history.forward()
})
document.addEventListener('click' , () => {
    window.history.go(3)  //определяет сколько шагов нужно пройти по историии браузера
})
const addToHistoryButtonElement = document
  .getElementById('add-to-history')
const showHistoryButtonElement = document
  .getElementById('show-history')

addToHistoryButtonElement.addEventListener('click', () => {
  window.history.pushState( //создает в историю новую сессию , также есть метод replaceState модифицирует последнюю запись , но не изменяет новую
    {
      example: 'Какой-то текст',
    },
    '',
    './catalog.html'
  )
})
//пример использования replaceState
showHistoryButtonElement.addEventListener('click', () => {
  console.log('history:', window.history)
})

const filterForm = document.querySelector('.filter')

// window.location.search
//   .replace('?', '')
//   .split('&')
//   .forEach((queryParam) => {
//     const [name, value] = queryParam.split('=')
//
//     filterForm[name].value = value
//   })
// for (let [name, value] of paramsFromUrl.entries()) {
//   filterForm[name].value = value
// }

filterForm.addEventListener('submit', (event) => {
  event.preventDefault()
  /* ... */
})

filterForm.addEventListener('change', () => {
  const formData = new FormData(filterForm)
  const formDataObj = Object.fromEntries(formData)
  const params = new URLSearchParams(formDataObj) //получаем данные в виде строки и потом преобразуем ее с помощью toStrind
  const paramsString = params.toString()

  window.history.replaceState(formDataObj, '', `${window.location.pathname}?${paramsString}`)
})

const paramsFromUrl = new URLSearchParams(window.location.search)

paramsFromUrl.forEach((value, name) => {
  filterForm[name].value = value
})
