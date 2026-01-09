data = (6 , 4,True , "discord")
print(data[0]) # tuple cant be modified
print(data[1:])

print(data.count("discord"))
print(len(data))

data2 = 5 , 7 ,21 ,True
data3 = (5,) # - tuple
data4 = (5) # - not tuple
print(data2)

for i in data:
    print(i)

nums = [34,2,1,1]

new_data = tuple(nums)
print(new_data)
word = "wq"
print(tuple(word))