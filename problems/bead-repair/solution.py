def main():
    add, remove, swap = map(int, input().split())
    old = input().strip()
    wanted = input().strip()

    cost = [j * add for j in range(len(wanted) + 1)]
    for bead in old:
        best = cost[0] + remove
        row = [best]
        for j, other in enumerate(wanted):
            keep = cost[j] if bead == other else cost[j] + swap
            best += add
            if cost[j + 1] + remove < best:
                best = cost[j + 1] + remove
            if keep < best:
                best = keep
            row.append(best)
        cost = row

    print(cost[-1])


main()
