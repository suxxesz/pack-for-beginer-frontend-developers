n = int(input("Enter the lenght:"))

user_list = []

i = 0

while i < n:
    string = "Enter the element #" + str(i + 1) + ": "
    user_list.append(input(string))

    i += 1
print(user_list)


#nums = [5,2,7, '50',False]
#
# print(num[0-4])
#For el in nums:
   # el *= 2
    #print(el)