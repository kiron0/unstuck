import sys


def main():
    n, *heights = map(int, sys.stdin.read().split())
    best = {0: 0}
    for h in heights:
        following = dict(best)
        for d, low in best.items():
            if following.get(d + h, -1) < low:
                following[d + h] = low
            apart = abs(d - h)
            lifted = low + (d if d < h else h)
            if following.get(apart, -1) < lifted:
                following[apart] = lifted
        best = following
    print(best[0])


main()
