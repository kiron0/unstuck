import sys


def describe(word):
    low = 0
    high = len(word) - 1
    while low < high and word[low] == word[high]:
        low += 1
        high -= 1
    if low >= high:
        return "mirror"
    without_left = word[low + 1 : high + 1]
    without_right = word[low:high]
    if without_left == without_left[::-1] or without_right == without_right[::-1]:
        return "almost"
    return "no"


def main():
    _, *words = sys.stdin.read().split()
    print("\n".join(map(describe, words)))


main()
