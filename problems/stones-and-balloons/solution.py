import sys


def main():
    rest = int(sys.stdin.read())
    row = ""
    while rest:
        row = str(rest % 2) + row
        rest = -(rest // 2)
    print(row or "0")


main()
