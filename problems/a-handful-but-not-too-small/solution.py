def main():
    _, l, r = map(int, input().split())
    bowls = list(map(int, input().split()))
    block = l + r
    values = [nuts % block // l for nuts in bowls]
    total = 0
    for value in values:
        total ^= value
    if total == 0:
        print(0)
        return
    answer = 0
    for nuts, value in zip(bowls, values):
        first = (value ^ total) * l
        last = min(first + l, block) - 1
        highest = nuts - l
        if first > last or highest < 0:
            continue
        start = first + (highest - first) // block * block
        if start >= 0 and start + last - first >= nuts - r:
            answer += 1
    print(answer)


main()
