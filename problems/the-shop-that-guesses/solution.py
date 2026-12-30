import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = data[2 : 2 + 2 * n : 2]
    sales = map(int, data[3 : 3 + 2 * n : 2])
    things = sorted((-sold, name) for name, sold in zip(names, sales))

    root = {}
    for _, name in things:
        place = root
        for letter in name:
            place = place.setdefault(letter, {})
            top = place.setdefault("top", [])
            if len(top) < 3:
                top.append(name)

    for text in data[2 + 2 * n :]:
        place = root
        for letter in text:
            place = place.get(letter)
            if place is None:
                print("-")
                break
        else:
            print(*place["top"])


main()
