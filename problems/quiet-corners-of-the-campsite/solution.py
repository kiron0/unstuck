def main():
    n, p = map(int, input().split())
    ranges = [tuple(map(int, input().split())) for _ in range(n)]
    groups = [set() for _ in range(p + 1)]
    for new_tent in range(n):
        comes_from = {}
        order = []
        waiting = [new_tent]
        done = 0
        while waiting:
            tent = waiting.pop()
            first, last = ranges[tent]
            for place in range(first, last + 1):
                if place not in comes_from:
                    comes_from[place] = tent
                    order.append(place)
            while not waiting and done < len(order):
                waiting.extend(groups[order[done]])
                done += 1
        place = min(order, key=lambda other: len(groups[other]))
        home = {tent: spot for spot in order for tent in groups[spot]}
        while True:
            tent = comes_from[place]
            groups[place].add(tent)
            if tent == new_tent:
                break
            place = home[tent]
            groups[place].remove(tent)
    print(sum(len(group) ** 2 for group in groups))


main()
