import python.mymodule as my

print(my.name)
my.hello()

from python.mymodule import add_three_numbers as add
print(add(1,2,0))

import cowsay as c
c.cow("hello")