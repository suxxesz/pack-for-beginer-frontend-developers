data = str(input("Введите текст: "))

file = open('STUDY/file.txt','a') # - w means what ypu open file in read mode (p.s , Study is directory , file.txt  is file , what i open)
# a - append , add a new inf
file.write(data + "\n") # clear 1 str
file.write("hello world\n")
file.write('!!!')


file.close   # - WARNING!
