// /c:/Users/User/PyCharmMiscProject/STUDY/JS/moudleconstants.js

export const APP_NAME = 'MyApp';
export const VERSION = '1.0.0';
export let debugMode = false;

export default function getAppInfo() {
    return {
        name: APP_NAME,
        version: VERSION,
        debug: debugMode,
    };
}