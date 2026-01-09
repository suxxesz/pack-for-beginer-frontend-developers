def calculator(num1, num2, operation):
        try:
            if operation == "+":
                return num1 + num2
            elif operation == "-":
                return num1 - num2
            elif operation == "*":
                return num1 * num2
            elif operation == "/":
                return num1 / num2
        except ZeroDivisionError:
            print("Деление на ноль нельзя")
        except ValueError:
            print("<Введите число пожалуйста!")
        else:
            print("неизвестная ошибка")
        finally:
            print("Ответ:",end=(""))
num1 = int(input("введите первое число: "))
operation = input("Введите операцию: ")
num2 = int(input("Введите второе число: "))
print(calculator(num1, num2, operation))
