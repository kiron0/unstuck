def wins(n):
    if n % 2:
        return False
    return n & (n - 1) != 0 or n.bit_length() % 2 == 1


def main():
    input()
    for n in map(int, input().split()):
        print("first" if wins(n) else "second")


main()
