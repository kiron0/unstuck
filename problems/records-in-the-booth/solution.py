import sys
from heapq import heappop, heappush


def main():
    n, k, *wishes = map(int, sys.stdin.buffer.read().split())
    booth = {}
    notes = []
    answers = []
    for wish, record in enumerate(wishes):
        leaving = 0
        count = 1
        if record in booth:
            count = booth[record][0] + 1
        elif len(booth) == k:
            while True:
                played, time = heappop(notes)
                leaving = wishes[time]
                if booth.get(leaving) == (played, time):
                    break
            del booth[leaving]
        booth[record] = (count, wish)
        heappush(notes, (count, wish))
        answers.append(leaving)
    print(*answers)


main()
