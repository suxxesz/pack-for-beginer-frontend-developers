number = 1 # int
str_num = "5"
print("Результат",number)

del number

number = 7

print("РЕзультат:",number)

digit = 4.55 #flow to str

word = ("Результат:")#string
print(word,digit)

# Сложение разных типов данных невозможно


bool = True #bool
print("Результат:",bool)
print(word + str(digit))
print(number + int(str_num))
print(word + str(number+int(str_num)))