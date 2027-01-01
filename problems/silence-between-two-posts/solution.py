def main():
    h, w = map(int, input().split())
    field = [input().strip() for _ in range(h)]
    places = {}
    links = [{} for _ in range(h + w)]
    for row in range(h):
        for column in range(w):
            square = field[row][column]
            if square in "AB":
                places[square] = (row, h + column)
            elif square == "#":
                links[row][h + column] = links[h + column][row] = 1
    if set(places["A"]) & set(places["B"]):
        print(-1)
        return

    def find_way():
        came = {point: -1 for point in places["A"]}
        queue = list(places["A"])
        for point in queue:
            if point in places["B"]:
                way = [point]
                while came[way[-1]] != -1:
                    way.append(came[way[-1]])
                return way
            for following, room in links[point].items():
                if room and following not in came:
                    came[following] = point
                    queue.append(following)
        return []

    ways = 0
    while True:
        way = find_way()
        if not way:
            break
        ways += 1
        for after, before in zip(way, way[1:]):
            links[before][after] -= 1
            links[after][before] += 1
    print(ways)


main()
