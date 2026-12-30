import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    cards = data[2 : 2 + n]
    size = int(1.5 * n / q**0.5) + 1
    order = []
    for i in range(q):
        first = data[2 + n + 2 * i] - 1
        last = data[3 + n + 2 * i]
        block = first // size
        order.append((block, -last if block % 2 else last, first, i))
    order.sort()

    count = [0] * 100001
    answers = [0] * q
    start = end = pairs = 0
    for _, last, first, place in order:
        last = abs(last)
        if first < start:
            for card in cards[first:start]:
                pairs += count[card]
                count[card] += 1
        if last > end:
            for card in cards[end:last]:
                pairs += count[card]
                count[card] += 1
        if first > start:
            for card in cards[start:first]:
                count[card] -= 1
                pairs -= count[card]
        if last < end:
            for card in cards[last:end]:
                count[card] -= 1
                pairs -= count[card]
        start = first
        end = last
        answers[place] = pairs
    print("\n".join(map(str, answers)))


main()
