import sys
from collections import Counter


def main():
    _, banner, *papers = sys.stdin.read().split()
    banner = "".join(sorted(banner))
    counts = [Counter(letter for letter in paper if letter in banner) for paper in papers]
    states = {banner}
    seen = {banner}
    used = 0
    while states:
        if "" in states:
            print(used)
            return
        used += 1
        following = set()
        for state in states:
            for count in counts:
                if state[0] not in count:
                    continue
                rest = state
                for letter, number in count.items():
                    rest = rest.replace(letter, "", number)
                if rest not in seen:
                    seen.add(rest)
                    following.add(rest)
        states = following
    print(-1)


main()
