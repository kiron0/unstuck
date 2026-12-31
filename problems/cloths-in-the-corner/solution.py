import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    cloths = sorted(zip(data[2 : 2 + 2 * n : 2], data[3 : 3 + 2 * n : 2]), reverse=True)
    xs = data[2 + 2 * n :: 2]
    ys = data[3 + 2 * n :: 2]
    size = 1000000
    counts = [0] * (size + 1)
    answers = [0] * q
    added = 0
    for place in sorted(range(q), key=xs.__getitem__, reverse=True):
        while added < n and cloths[added][0] >= xs[place]:
            i = cloths[added][1]
            while i <= size:
                counts[i] += 1
                i += i & -i
            added += 1
        answer = added
        i = ys[place] - 1
        while i > 0:
            answer -= counts[i]
            i &= i - 1
        answers[place] = answer
    print("\n".join(map(str, answers)))


main()
