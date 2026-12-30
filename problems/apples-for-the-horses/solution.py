import sys


def main():
    n, *horses = map(int, sys.stdin.buffer.read().split())
    apples = [0] * (n + 1)
    for i in sorted(range(n), key=horses.__getitem__):
        need = 0
        if i and horses[i - 1] < horses[i]:
            need = apples[i - 1]
        if i + 1 < n and horses[i + 1] < horses[i]:
            need = max(need, apples[i + 1])
        apples[i] = need + 1
    print(sum(apples))


main()
