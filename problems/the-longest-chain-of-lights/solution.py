import sys
from collections import deque


def main():
    _, k, *numbers = map(int, sys.stdin.buffer.read().split())
    queue = deque()
    longest = -1
    for place, height in zip(numbers[::2], numbers[1::2]):
        while queue and place - queue[0][0] > k:
            queue.popleft()
        if queue:
            longest = max(longest, queue[0][1] + place + height)
        worth = height - place
        while queue and queue[-1][1] <= worth:
            queue.pop()
        queue.append((place, worth))
    print(longest)


main()
