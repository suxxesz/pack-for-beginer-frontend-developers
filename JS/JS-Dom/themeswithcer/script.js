class ThemeSwithcer {
    selectors =  {
        switchThemeButton: '[data-js-theme-switcher]' ,
    }
    themes = {
        dark: 'dark' , 
        light:'light' , 
    }
    stateClasses = {
        isDarkTheme: 'is-dark-theme' ,
    }
    storageKey = 'theme'

    constructor() {
        this.switchThemeButtonElement = document.querySelector(this.selectors.switchThemeButton)
        this.setInitialTheme()
        this.bindEvents()
    }
    get isDarkThemeCached() {
    return localStorage.getItem(
            this.storageKey , 
            this.isDarkThemeCached
        )
    } 

    setInitialTheme() {
        document.documentElement.classList.toggle(
            this.stateClasses.isDarkTheme , 
            this.isDarkThemeCached 
        )
    }

    onClick = () => {
        localStorage.setItem(
            this.storageKey ,
            this.storageKey ? this.themes.light : this.themes.dark
        )
        document.documentElement.classList.toggle(
            this.stateClasses.isDarkTheme )
    }

    bindEvents() {
        this.switchThemeButtonElement.addEventListener('click' , this.onClick)
    }
}

new ThemeSwithcer()