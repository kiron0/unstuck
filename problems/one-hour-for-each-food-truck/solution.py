from collections import deque


def main():
    n, budget = map(int, input().split())
    power = list(map(int, input().split()))
    hourly = list(map(int, input().split()))
    line = deque()
    left = total = best = 0
    for right in range(n):
        while line and power[line[-1]] <= power[right]:
            line.pop()
        line.append(right)
        total += hourly[right]
        while left <= right and power[line[0]] + (right - left + 1) * total > budget:
            if line[0] == left:
                line.popleft()
            total -= hourly[left]
            left += 1
        best = max(best, right - left + 1)
    print(best)


main()
