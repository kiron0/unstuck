def main():
    rows, cols = map(int, input().split())
    width = cols + 1
    garden = "".join(input().strip() + "#" for _ in range(rows)) + "#" * width

    bare = [plot != "#" for plot in garden]
    soil = sum(bare)
    edge = [i for i, plot in enumerate(garden) if plot == "M"]
    for i in edge:
        bare[i] = False

    hour = 0
    green = len(edge)
    while True:
        fresh = []
        for i in edge:
            for near in (i - width, i - 1, i + 1, i + width):
                if bare[near]:
                    bare[near] = False
                    fresh.append(near)
        if not fresh:
            break
        hour += 1
        green += len(fresh)
        edge = fresh

    print(-1 if green < soil else f"{hour} {len(edge)}")


main()
