print("Welcome Python math Computer Program")
print("____________________")
print(" ")
print("This Programme will help you to perform some basic math function like Addition and substraction also division")

#operations
username = input("Enter your name that to user in this program: ")
print (" ")
print("Welcome!, " + username)
print(" ")

print("What would to perform today")
print(" ")

#options
print("1: Addition: ")
print("2: Division: ")
print("3: Multiplication: ")

#capturing user selection
operation = input("Select from the list by typing number from 1 to 3: ")
print(" ")
#capturing two user numbers
num1 = input("Enter the first number: ")
print(" ")
num2 = input("Enter the second number: ")
print(" ")
#conditional statement to perform operation per user selection
if operation == "1":
    sum = num1 + num2
    print("Dear! " + username + " the Sum of " + num1 + " and " + num2 + " is " + sum)
