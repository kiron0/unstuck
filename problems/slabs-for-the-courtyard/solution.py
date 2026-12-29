import sys


def main():
    _, columns, *yard = sys.stdin.read().split()
    columns = int(columns)
    mod = 1_000_000_007

    ways = {0: 1}
    for row in yard:
        for column, square in enumerate(row):
            bit = 1 << column
            right = bit << 1 if column + 1 < columns else 0
            following = {}
            for border, count in ways.items():
                if square == "#":
                    if not border & bit:
                        following[border] = following.get(border, 0) + count
                elif border & bit:
                    border ^= bit
                    following[border] = following.get(border, 0) + count
                else:
                    down = border | bit
                    following[down] = following.get(down, 0) + count
                    if right and not border & right:
                        border |= right
                        following[border] = following.get(border, 0) + count
            ways = following
        ways = {border: count % mod for border, count in ways.items()}
    print(ways.get(0, 0))


main()
