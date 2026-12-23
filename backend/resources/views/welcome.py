print("Welcome to the Python Math Computer Program")
print("____________________")
print(" ")
print("This program will help you perform some basic math functions like Addition, Subtraction, and Division.")

# Operations
username = input("Enter your name to use in this program: ")
print(" ")
print("Welcome, " + username + "!")
print(" ")

print("What would you like to perform today?")
print(" ")

# Options
print("1: Addition")
print("2: Division")
print("3: Multiplication")

# Capturing user selection
operation = input("Select from the list by typing a number from 1 to 3: ")
print(" ")

# Capturing two user numbers
num1 = float(input("Enter the first number: "))
print(" ")
num2 = float(input("Enter the second number: "))
print(" ")

# Conditional statement to perform operation based on user selection
if operation == "1":
    result = num1 + num2
    print("Dear " + username + ", the sum of " + str(num1) + " and " + str(num2) + " is " + str(result))
elif operation == "2":
    if num2 != 0:
        result = num1 / num2
        print("Dear " + username + ", the division of " + str(num1) + " by " + str(num2) + " is " + str(result))
    else:
        print("Error: Division by zero is not allowed.")
elif operation == "3":
    result = num1 * num2
    print("Dear " + username + ", the multiplication of " + str(num1) + " and " + str(num2) + " is " + str(result))
else:
    print("Invalid selection. Please select a number from 1 to 3.")
