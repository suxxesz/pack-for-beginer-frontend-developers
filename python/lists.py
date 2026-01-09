#       0,1,2,3,4,5,6,7,8      ,9     ,10 - у каждого числа есть свои идексы
from token import NUMBER

nums = [1,2,3,4,5,6,7,8,True, "Hello",4.12,[5,7]] # список это несколько перменных
#                ...   -7  -6    -5       -4       -3   -2 -1


nums[0] = 50
nums[1] = 1

print(nums)
print(nums[3])


numbers = [5,4,1]
# numbers[3] = 5
numbers.append(100) # add a new number or str in list
numbers.insert(1,True) # shift (index_) in right and add a new object)
b = [5 , 6, 8]
numbers.extend(b) # add a new objects at the end of list
numbers.sort() # False - 0 , True - 1 , sort numbers in ascending order
#numbers.reverse() - revers numbers in list
numbers.pop(-2)  # remove last number or remove any number by index
numbers.remove(1)  # remove certain number
#numbers.clear - clear all numbers in list
print(numbers)
print(numbers.count(True))# count and print certain indexes ,which you mark in round bracket (Enter the number or str,bool ot float)
print(len(numbers)) # len give you lenght certain list