import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    machines = sorted(zip(data[1::2], data[2::2]))
    start, end = machines[0]
    loud = quiet = 0
    for first, last in machines:
        if first > end:
            loud += end - start
            quiet = max(quiet, first - end)
            start = first
        if last > end:
            end = last
    print(loud + end - start, quiet)


main()
