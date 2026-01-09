class Cat:
    name = None
    age = None
    isHappy = None

    def __init__(self, name=None, age=None, isHappy=None): # constructor
        self.name = name
        self.age = age
        self.isHappy = isHappy


    def set_data(self, name, age, isHappy):
        self.name = name
        self.age = age
        self.isHappy = isHappy
        self.get_data()
        self.set_data(name, age, isHappy)

    def get_data(self):
        print(self.name, "age" ,self.age, "isHappy"  ,self.isHappy)

cat1 = Cat("Goga",3,True)
#cat1.name = 'cat1'
#cat1.age = 2
#cat1.isHappy = True
#cat1.set_data("Goga", 3, True)
cat2 = Cat("Barsik", True)
#cat2.name = 'cat2'
#cat2.age = 23
#cat2.isHappy = False
#cat1.set_data("Barsik", 2, True)

print(cat1.name, cat1.age, cat1.isHappy)
cat1.get_data()
cat2.get_data()