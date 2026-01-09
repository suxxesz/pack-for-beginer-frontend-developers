#       y-0, a-1 p-2 r-3 o-4   - indexes of string
word = 'yapro, for, real'
print(word[1])
print(len(word)) # count how many letters in word
print(word.count('y'))
print(word.upper()) # makes all symblos in CAPS or when word.lower change symbols in default size
print(word.isupper())
print(word.islower())
print(word.capitalize()) # makes symbol in first register bigger
print(word.find('a'))
print(word.split(", "))
hobby = word.split(', ')
print(hobby[1])

# indexes-
word = "Football"

print(word[0:4])
print(word[4:])
print(word[4:-1])
print(word[1:-1:2])

lis = [6 , 1 , "Stroka", True , 6.2]
print(lis[2:-1:2])
print(lis[::-1])