import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))

    roofs = []
    links = 0
    for height in data[1 : 1 + data[0]]:
        while roofs and roofs[-1] < height:
            roofs.pop()
            links += 1
        if roofs:
            links += 1
        if not roofs or roofs[-1] != height:
            roofs.append(height)

    print(links)


main()
