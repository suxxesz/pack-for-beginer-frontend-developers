//При отправлении форм необходимы 2 аттрибута:action="Ссылка на скрипт обработчик" , method="get / post"
//убираем поведение по умолчанию
const formElement = document.querySelector('form')

formElement.addEventListener('submit' , (event) => {
    event.preventDefault()//убираем стандартное поведение формы 

    const formData = {

    }

    for(const element of formElement.elements) {
        if(!element.name){
            continue
        } //убираем нежелательные элементы обьекта(филдсеты и т п)
        if(element.type = 'checkbox'){
            formData[element.name] = element.checked
            continue
        }

        if(element.type === ' radio' && !element.checked) {
            continue
        }

        formData[element.name] = element.value//добавляем в обьект
        }

    console.log(formData)
})

//Но существует более рациональный способ через класс formData , который более автоматизирован и понятнен

formElement.addEventListener('submit' , (event) => {
    event.preventDefault()//убираем стандартное поведение формы 

    const formData = new FormData(formElement)
    //Чтобы увидеть содержимое , нужно пройтись по этому обьекту с помощью цикла
    formData.forEach((value , name) => {//вначале идет value , потом name
        console.log(`${name}: ${value}`)
    })

    //или использовать Object.fromEntries

    console.log(Object.fromEntries(formData))//Еще удобнее чем через forEach

    //Пару специальных методов для formData 1 - append , добавляет 
    formData.append('ex' , 'blebleble')
    formData.append('example', 'bla-bla-bla')
    console.log('Значение по ключу "name":', formData.get('example'))
    console.log('Есть ли запись по ключу "name"?', formData.has('example'))
    formData.delete('example')
})