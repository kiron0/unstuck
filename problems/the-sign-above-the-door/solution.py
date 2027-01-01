def main():
    n, door = map(int, input().split())
    heights = [0] + list(map(int, input().split())) + [0]
    first = last = door
    lowest = best = heights[door]
    for width in range(2, n + 1):
        if heights[first - 1] > heights[last + 1]:
            first -= 1
            wall = heights[first]
        else:
            last += 1
            wall = heights[last]
        if wall < lowest:
            lowest = wall
        if lowest * width > best:
            best = lowest * width
    print(best)


main()
