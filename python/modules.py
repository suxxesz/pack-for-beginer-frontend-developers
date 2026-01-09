import time # время
from email.contentmanager import raw_data_manager

time.sleep(1)
print("<UNK> <UNK> <UNK> <UNK>")

import datetime as d

print(d.datetime.now().time().hour)
import datetime as d, sys,os,platform # system , os and platform
print(sys.path)
print(os.name)
print(platform.system())
import random
print(random.random().__str__()) # ramdom bool float int or str
import math
print(math.sin(1))
from math import sqrt  as s ,ceil # в модулях можно обращаться к оперделнной функции  через from , sqrt - квадратный корень,
#ceil - округление
print(s(100))
print(ceil(s(25)))
