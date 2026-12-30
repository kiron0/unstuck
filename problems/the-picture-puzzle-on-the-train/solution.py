import sys
from collections import deque


def main():
    trays = sys.stdin.read().split("\n")[1:]
    beside = [(1, 4), (0, 2, 5), (1, 3, 6), (2, 7), (0, 5), (1, 4, 6), (2, 5, 7), (3, 6)]
    slides = {"12345670": 0}
    queue = deque(slides)
    while queue:
        tray = queue.popleft()
        gap = tray.index("0")
        for place in beside[gap]:
            tiles = list(tray)
            tiles[gap], tiles[place] = tiles[place], "0"
            following = "".join(tiles)
            if following not in slides:
                slides[following] = slides[tray] + 1
                queue.append(following)
    print("\n".join(str(slides.get(tray.replace(" ", ""), -1)) for tray in trays if tray))


main()
