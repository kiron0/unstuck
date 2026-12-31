import sys
from functools import lru_cache


def main():
    _, *row = map(int, sys.stdin.read().split())
    tiles = []
    sizes = []
    for tile in row:
        if tiles and tiles[-1] == tile:
            sizes[-1] += 1
        else:
            tiles.append(tile)
            sizes.append(1)
    partners = [[j for j in range(i + 1, len(tiles)) if tiles[j] == tiles[i]] for i in range(len(tiles))]

    @lru_cache(maxsize=None)
    def best(first, last, waiting):
        if first > last:
            return 0
        size = waiting + sizes[first]
        result = size * size + best(first + 1, last, 0)
        for other in partners[first]:
            if other > last:
                break
            result = max(result, best(first + 1, other - 1, 0) + best(other, last, size))
        return result

    print(best(0, len(tiles) - 1, 0))


main()
