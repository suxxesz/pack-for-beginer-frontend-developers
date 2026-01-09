for i in range(1 , 6 , 2): # цикл for i- переменная in range- количество циклов (1 число указывает от какого числа идет отсчет
    # 2 число до какого числа идет цикл (на 1 меньше ) и 3 число указывает во сколько раз оно будет увеличиваться
    print(i)

count = 0
word = "Hello world!"
for i in word:
    if  i == "l" or i == "!":
        count += 1
print("Count:", count)


i = 5
while i <= 15:
    print(i)
    i += 2

# i = True
# while i:
    #print(i) - <Бесконечный цикл


ISHASCAR = True
while ISHASCAR:
    if input("ENTER THE NUMBER") == "Stop":
        ISHASCAR = False


for i in range(1,11):
    if i == 5:
        break

    if i % 2 == 0:
            continue

print(i)