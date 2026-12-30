import sys


def main():
    n, *peaks = map(int, sys.stdin.buffer.read().split())
    mod = 1000000007
    ranks = {height: i for i, height in enumerate(sorted(set(peaks)), 1)}
    most = len(ranks)
    lengths = [0] * (most + 1)
    counts = [0] * (most + 1)
    best = [0] * (n + 2)
    longest = 0
    for peak in peaks:
        rank = ranks[peak]
        length = count = 0
        i = rank - 1
        while i:
            if lengths[i] > length:
                length = lengths[i]
                count = counts[i]
            elif lengths[i] == length:
                count += counts[i]
            i &= i - 1
        count = count % mod if length else 1
        length += 1
        i = rank
        while i <= most:
            if lengths[i] < length:
                lengths[i] = length
                counts[i] = count
            elif lengths[i] == length:
                counts[i] = (counts[i] + count) % mod
            i += i & -i
        best[length] = (best[length] + count) % mod
        longest = max(longest, length)
    print(longest, best[longest])


main()
