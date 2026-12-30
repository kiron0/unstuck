import sys


def main():
    first, second = sys.stdin.read().split()
    ways = [{}]
    link = [-1]
    size = [0]
    last = 0
    for letter in first:
        now = len(ways)
        ways.append({})
        size.append(size[last] + 1)
        link.append(0)
        place = last
        while place >= 0 and letter not in ways[place]:
            ways[place][letter] = now
            place = link[place]
        last = now
        if place < 0:
            continue
        other = ways[place][letter]
        if size[other] == size[place] + 1:
            link[now] = other
            continue
        copy = len(ways)
        ways.append(ways[other].copy())
        size.append(size[place] + 1)
        link.append(link[other])
        while place >= 0 and ways[place].get(letter) == other:
            ways[place][letter] = copy
            place = link[place]
        link[other] = link[now] = copy

    place = length = best = end = 0
    for i, letter in enumerate(second, 1):
        while place and letter not in ways[place]:
            place = link[place]
            length = size[place]
        if letter in ways[place]:
            place = ways[place][letter]
            length += 1
        if length > best:
            best = length
            end = i
    print(best)
    print(second[end - best : end] or "-")


main()
