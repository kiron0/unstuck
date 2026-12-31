import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    minutes = [0] * (n + 1)
    active = [0]
    last = 0
    for time, job in zip(numbers[::2], numbers[1::2]):
        minutes[active[-1]] += time - last
        last = time
        if job:
            active.append(job)
        else:
            active.pop()
    print(*minutes[1:])


main()
