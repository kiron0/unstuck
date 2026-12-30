import sys


def main():
    n, *colours = map(int, sys.stdin.read().split())
    need = [0] * n
    for left in range(n - 1, -1, -1):
        colour = colours[left]
        inner = before = 0
        for right in range(left + 1, n):
            old = need[right]
            if colours[right] == colour:
                before = inner
            elif old < before:
                before = old + 1
            else:
                before += 1
            need[right] = before
            inner = old
    print(need[-1])


main()
