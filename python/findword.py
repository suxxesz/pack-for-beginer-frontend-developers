numbers = str(input("Enter the symbols:"))
found = None
i = str(input("Enter the letter:"))
for i in numbers:
    if i == i:
        found = True
        break
else:
    found = False
print(i,"in word:",found)