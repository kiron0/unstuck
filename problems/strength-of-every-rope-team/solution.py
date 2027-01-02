from itertools import accumulate


def main():
    n = int(input())
    climbers = list(map(int, input().split()))
    left = [-1] * n
    right = [n] * n
    stack = []
    for i, strength in enumerate(climbers):
        while stack and climbers[stack[-1]] >= strength:
            right[stack.pop()] = i
        if stack:
            left[i] = stack[-1]
        stack.append(i)
    sums = accumulate(climbers, initial=0)
    totals = list(accumulate(sums, initial=0))
    answer = 0
    for i, strength in enumerate(climbers):
        over_ends = totals[right[i] + 1] - totals[i + 1]
        over_starts = totals[i + 1] - totals[left[i] + 1]
        answer += strength * ((i - left[i]) * over_ends - (right[i] - i) * over_starts)
    print(answer % 1000000007)


main()
