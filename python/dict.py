country = {(5,6,True): 3}
print(country[(5,6,True)])
#           1             2                       3  <<<--------- INDEXES
countys = {'code' : 'ru','name': 'Russia', "population": 162}
print(countys['name'])
count = dict(code='RU', name='RUSSIAN')
print(countys['name'])
print(countys.items())


countys = {'code' : 'ru','name': 'Russia', "population": 162}
for i,val in countys.items():
    print(i,'-',val)

print(countys.get('code'))
# country.pop ('name')- убрать
# country.popitem() - удалить ключ
# country.clear
# country.keys - список элементов(ключей)
# country.items()
# country.update or country['code'] = 'None'