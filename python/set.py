#data = set('hello')


data = {5,7,3,4} # В словарях мы испольузем ключи , а в множествах - значения . При всем этом запись что там что там в круглых скобках

# data[0} = 42 - удалять и доабьвлять элементы используем функцию ADD ИЛИ POP
data.add(32)
data.update([True,42,"helolo"])
data.remove(True)
data.pop()
#data.clear

nums= [4,1,41,3,4]
new_nums = set(nums)
print(data)
print(new_nums)

el = [421,1,1,2]
print(el)

newdata = frozenset([5,1,1,4,7,52])   # frozenset это то же множество set но с функцией кортежа (нельзя изменять)
print(newdata)
