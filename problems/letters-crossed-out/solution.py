import sys
from collections import defaultdict


def main():
    text, word = sys.stdin.read().split()
    places = defaultdict(list)
    for i in range(len(word), 0, -1):
        places[word[i - 1]].append(i)

    ways = [1] + [0] * len(word)
    for letter in text:
        for i in places[letter]:
            ways[i] = (ways[i] + ways[i - 1]) % 1000000007
    print(ways[-1])


main()
