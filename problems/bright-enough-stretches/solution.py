import sys
from collections import Counter
from itertools import accumulate
from operator import xor


def pairs(values, target):
    counts = Counter(values)
    if target == 0:
        return sum(count * (count - 1) for count in counts.values()) // 2
    return sum(count * counts.get(value ^ target, 0) for value, count in counts.items()) // 2


def main():
    _, k, *switches = map(int, sys.stdin.read().split())
    values = list(accumulate(switches, xor, initial=0))
    stretches = pairs(values, k)
    for bit in range(30):
        if not k >> bit & 1:
            stretches += pairs([value >> bit for value in values], k >> bit | 1)
    print(stretches)


main()
