try:
    x = 5/1
    x = int(input())
except ZeroDivisionError:
    print("На ноль делить нельзя")
except ValueError:
    print("Вы ввели что-то не так")