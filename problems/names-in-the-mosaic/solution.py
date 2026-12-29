import sys


def main():
    first, *lines = sys.stdin.read().split("\n")
    rows, columns, n = map(int, first.split())
    width = columns + 1
    floor = [letter for line in lines[:rows] for letter in line.strip() + "#"] + ["#"] * width

    root = {}
    for place, name in enumerate(lines[rows : rows + n], 1):
        node = root
        for letter in name.strip():
            node = node.setdefault(letter, {})
        node["name"] = place

    found = []

    def walk(tile, before):
        letter = floor[tile]
        node = before[letter]
        if "name" in node:
            found.append(node.pop("name"))
        floor[tile] = "#"
        for near in (tile - width, tile + width, tile - 1, tile + 1):
            if floor[near] in node:
                walk(near, node)
        floor[tile] = letter
        if not node:
            del before[letter]

    for tile in range(rows * width):
        if floor[tile] in root:
            walk(tile, root)

    print(len(found))
    if found:
        print(*sorted(found))


main()
