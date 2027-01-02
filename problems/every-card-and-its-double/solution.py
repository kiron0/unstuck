from collections import Counter


def main():
    input()
    left = Counter(map(int, input().split()))
    total = left.pop(0, 0) // 2
    for number in sorted(left, key=abs):
        double = 2 * number
        if double in left:
            pairs = min(left[number], left[double])
            left[double] -= pairs
            total += pairs
    print(total)


main()
