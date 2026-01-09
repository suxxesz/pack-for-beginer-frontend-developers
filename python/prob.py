def areTemperatureOdd(temp):
    temp = int(input('Введите температуру'))
    for temp in range(1 , 13):
        temp -= 1
    if(temp > 0):
        print('Температура не упала  до отрицательной')
    else:
        print('Температура все же упала до отрицательной')