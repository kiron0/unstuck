import sys


def main():
    m, rock, *stones = map(int, sys.stdin.read().split())
    if sum(stones) <= rock:
        print(0)
        return
    stones.sort(reverse=True)

    known = {}

    def good(left, rest):
        if stones[next(i for i in range(m) if rest >> i & 1)] > left:
            return True
        if rest in known:
            return known[rest]
        result = False
        for i in range(m):
            if rest >> i & 1 and not good(left - stones[i], rest ^ 1 << i):
                result = True
                break
        known[rest] = result
        return result

    full = (1 << m) - 1
    print(sum(stone > rock or not good(rock - stone, full ^ 1 << i) for i, stone in enumerate(stones)))


main()
