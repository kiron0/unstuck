def main():
    rows, cols = map(int, input().split())
    width = cols + 1
    maze = "#" * width + "".join(input().strip() + "#" for _ in range(rows)) + "#" * width
    gates = [1 << "ABCDEF".index(sign) if sign in "ABCDEF" else 0 for sign in maze]
    plates = [1 << "abcdef".index(sign) if sign in "abcdef" else 0 for sign in maze]
    goal = maze.index("X")

    seen = [bytearray(64) for _ in maze]
    start = maze.index("S")
    seen[start][0] = 1
    wave = [(start, 0)]
    steps = 0
    while wave:
        following = []
        for place, open in wave:
            if place == goal:
                print(steps)
                return
            for next in (place + 1, place - 1, place + width, place - width):
                if maze[next] == "#" or gates[next] & ~open:
                    continue
                after = open ^ plates[next]
                if not seen[next][after]:
                    seen[next][after] = 1
                    following.append((next, after))
        wave = following
        steps += 1
    print(-1)


main()
