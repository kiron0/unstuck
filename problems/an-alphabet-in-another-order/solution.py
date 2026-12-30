import sys
from heapq import heapify, heappop, heappush


def main():
    _, *words = sys.stdin.read().split()
    after = {letter: set() for letter in set("".join(words))}
    for word, following in zip(words, words[1:]):
        for one, other in zip(word, following):
            if one != other:
                after[one].add(other)
                break
        else:
            if len(word) > len(following):
                print("wrong")
                return

    waits = dict.fromkeys(after, 0)
    for letters in after.values():
        for letter in letters:
            waits[letter] += 1
    free = [letter for letter, count in waits.items() if not count]
    heapify(free)
    order = []
    while free:
        letter = heappop(free)
        order.append(letter)
        for other in after[letter]:
            waits[other] -= 1
            if not waits[other]:
                heappush(free, other)
    print("".join(order) if len(order) == len(after) else "wrong")


main()
