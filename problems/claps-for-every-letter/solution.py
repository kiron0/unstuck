import sys


def main():
    names = sys.stdin.read().split()[1:]
    following = {}
    count = [0]
    ways = []
    for name in names:
        place = 0
        way = []
        for letter in name:
            key = (place, letter)
            place = following.get(key, 0)
            if place == 0:
                place = len(count)
                following[key] = place
                count.append(0)
            count[place] += 1
            way.append(place)
        ways.append(way)
    print("\n".join(str(sum(count[place] for place in way)) for way in ways))


main()
