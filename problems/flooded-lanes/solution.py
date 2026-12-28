import sys


def main():
    size, *grid = sys.stdin.read().split("\n", 1)
    rows, cols = map(int, size.split())
    width = cols + 1
    blocks = grid[0].rstrip("\n") + "\n" * (width + 1)

    goal = rows * width - 2
    done = [block == "\n" for block in blocks]
    current = [0]
    pumps = 0
    while True:
        later = []
        while current:
            block = current.pop()
            if done[block]:
                continue
            done[block] = True
            if block == goal:
                print(pumps)
                return
            for side in (block + 1, block - 1, block + width, block - width):
                if not done[side]:
                    (later if blocks[side] == "~" else current).append(side)
        current = later
        pumps += 1


main()
