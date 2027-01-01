import sys


def main():
    n, first, *behind = map(int, sys.stdin.read().split())
    following = [0] + behind

    odd = first
    even = first_even = following[first]
    while even and following[even]:
        following[odd] = following[even]
        odd = following[odd]
        following[even] = following[odd]
        even = following[even]
    following[odd] = first_even

    print(first)
    print(*following[1:])


main()
