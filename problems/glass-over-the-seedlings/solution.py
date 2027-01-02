import sys


def main():
    sys.setrecursionlimit(10000)
    h, w = map(int, input().split())
    line = w + 2
    grid = "." * line + "".join("." + input().strip() + "." for _ in range(h)) + "." * line
    dark = [i for i, square in enumerate(grid) if square == "*" and (i // line + i % line) % 2 == 0]
    links = {i: [j for j in (i + 1, i - 1, i + line, i - line) if grid[j] == "*"] for i in dark}
    partner = {}
    matched = set()

    def find_partner(place, visited):
        visited.add(place)
        for other in links[place]:
            owner = partner.get(other)
            if owner is None or owner not in visited and find_partner(owner, visited):
                partner[other] = place
                return True
        return False

    before = -1
    while before != len(matched):
        before = len(matched)
        visited = set()
        for place in dark:
            if place not in matched and place not in visited and find_partner(place, visited):
                matched.add(place)
    print(grid.count("*") - len(matched))


main()
