import sys


def main():
    items = sys.stdin.read().split()
    n = int(items[0])
    branches = {}
    complete = {}
    count = 1

    for start in items[2:n + 2]:
        place = 0
        for letter in start:
            key = (place, letter)
            following = branches.get(key)
            if following is None:
                following = count
                branches[key] = count
                count += 1
            place = following
            if place in complete:
                break
        complete[place] = True

    def shorten(word):
        place = 0
        for i, letter in enumerate(word):
            place = branches.get((place, letter))
            if place is None:
                return word
            if place in complete:
                return word[:i + 1]
        return word

    print(" ".join(map(shorten, items[n + 2:])))


main()
