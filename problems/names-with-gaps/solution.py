import sys


def main():
    pattern, _, *names = sys.stdin.read().split()
    size = len(pattern)
    stars = [j for j, sign in enumerate(pattern) if sign == "*"]
    masks = {letter: 0 for letter in "abcdefghijklmnopqrstuvwxyz"}
    for letter in masks:
        masks[letter] = sum(1 << j for j, sign in enumerate(pattern) if sign == letter or sign == "?")
    stay = sum(1 << j for j in stars)

    def skip(row):
        while True:
            more = row | (row & stay) << 1
            if more == row:
                return row
            row = more

    start = skip(1)
    places = []
    for place, name in enumerate(names, 1):
        row = start
        for letter in name:
            row = skip((row & masks[letter]) << 1 | row & stay)
        if row >> size & 1:
            places.append(place)
    print(len(places))
    if places:
        print(*places)


main()
