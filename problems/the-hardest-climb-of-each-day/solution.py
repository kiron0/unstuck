import sys


def main():
    n, d, *climbs = map(int, sys.stdin.buffer.read().split())
    if d > n:
        print(-1)
        return
    never = 10 ** 18
    before = [0] + [never] * n
    for _ in range(d):
        now = [never]
        stack = [(never, never, never)]
        for climb, lowest in zip(climbs, before):
            while stack[-1][0] <= climb:
                other = stack.pop()[1]
                if other < lowest:
                    lowest = other
            result = lowest + climb
            higher = stack[-1][2]
            if higher < result:
                result = higher
            stack.append((climb, lowest, result))
            now.append(result)
        before = now
    print(before[n])


main()
