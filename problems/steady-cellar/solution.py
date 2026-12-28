import sys
from collections import deque


def main():
    n, d, *hours = map(int, sys.stdin.buffer.read().split())

    warm, cold = deque(), deque()
    start = longest = first = 0
    for i, value in enumerate(hours):
        while warm and hours[warm[-1]] <= value:
            warm.pop()
        while cold and hours[cold[-1]] >= value:
            cold.pop()
        warm.append(i)
        cold.append(i)

        while hours[warm[0]] - hours[cold[0]] > d:
            start += 1
            if warm[0] < start:
                warm.popleft()
            if cold[0] < start:
                cold.popleft()
        if i - start + 1 > longest:
            longest = i - start + 1
            first = start

    print(longest, first + 1)


main()
