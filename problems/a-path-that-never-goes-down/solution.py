import sys
from bisect import bisect_left
from itertools import accumulate


def main():
    numbers = list(map(int, sys.stdin.buffer.read().split()))
    n, q = numbers[:2]
    height = [0] + numbers[2:n + 2]
    sums = list(accumulate(height))
    starts = numbers[n + 2::2]
    ends = numbers[n + 3::2]
    beginning_at = [[] for _ in range(n + 1)]
    for question, start in enumerate(starts):
        beginning_at[start].append(question)
    answers = [0] * q
    total = [0] * (n + 2)
    chain = []
    for place in range(n, 0, -1):
        own = height[place]
        while chain and height[-chain[-1]] <= own:
            chain.pop()
        higher = -chain[-1] if chain else n + 1
        total[place] = own * (higher - place) + total[higher]
        chain.append(-place)
        for question in beginning_at[place]:
            end = ends[question]
            last = -chain[bisect_left(chain, -end)]
            wanted = total[place] - total[last] + height[last] * (end - last + 1)
            answers[question] = wanted - sums[end] + sums[place - 1]
    print("\n".join(map(str, answers)))


main()
