const preloaderElement = document.querySelector('.preloader')

//Создание камстомного события(new Event или CustomEvemt(лучший вариант и можно добавлять детали к элементу))

const preloaderCloseEvent = new CustomEventEvent('preloaderClose' , 
    {
        bubles: true , 
        detail: {
            closestAnimationName: event.animationName , 
            closestAnimationDuration: event.elapsedTime ,
        }
})

preloaderElement.addEventListener('animationend' , (event) => {
    if(event.animationName === 'fade--in'){
        preloaderElement.dispatchEvent(preloaderCloseEvent)
    }
})