class building:
    __year =  None # incapsulation is protection func , written by __
    __city = None

    def __init__(self,year,city):
        self.year = year
        self.city = city

    def get_info(self):
        print("Year:",self.year,"City:",self.city)


class School(building):# in python you can't enter two parents in legacy  func because it wasnt work in python))))
    pupils = 0

    def __init__(self,year,city,pupils):
        super(School,self).__init__(year,city)
        self.pupils = pupils
        self.year = year
    def get_info(self):
        super(School,self).get_info() # this func takes func in parents class (super)  <---- polimorphizm
        print("pupils:",self.pupils)
class house(building):
    pass

class shop(building):
    pass
try:
    school =  School(2000,'moscow',10000)
    house = building(2000,"moscow")
    shop = building(2000,"moscow")
    school.get_info()
    shop.get_info()
    print(school.__year == 5) # __year is locked
except  AttributeError:
    print("Инкапсуляция:")