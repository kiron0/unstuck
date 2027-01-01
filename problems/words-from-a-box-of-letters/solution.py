import sys
from collections import Counter


def main():
    _, box, values, *words = sys.stdin.read().strip().split("\n")
    points = list(map(int, values.split()))
    left = Counter(box)
    needs = [Counter(word) for word in words]
    worth = [sum(points[ord(letter) - 97] for letter in word) for word in words]

    def most(i):
        if i == len(words):
            return 0
        best = most(i + 1)
        if all(left[letter] >= count for letter, count in needs[i].items()):
            left.subtract(needs[i])
            best = max(best, worth[i] + most(i + 1))
            left.update(needs[i])
        return best

    print(most(0))


main()
