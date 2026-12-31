import sys


def main():
    n, _, *sizes = map(int, sys.stdin.buffer.read().split())
    needs = sorted(sizes[:n])
    dressed = 0
    for coat in sorted(sizes[n:]):
        if dressed < n and coat >= needs[dressed]:
            dressed += 1
    print(dressed)


main()
