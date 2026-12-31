import sys


def name_of(number):
    name = ""
    while number:
        number, letter = divmod(number - 1, 26)
        name = chr(97 + letter) + name
    return name


def number_of(name):
    number = 0
    for letter in name:
        number = number * 26 + ord(letter) - 96
    return number


def main():
    _, *lockers = sys.stdin.read().split()
    answers = [number_of(locker) if locker.isalpha() else name_of(int(locker)) for locker in lockers]
    print("\n".join(map(str, answers)))


main()
