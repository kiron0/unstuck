def main():
    n = int(input())
    reach = [0] * (n + 1)
    for i, size in enumerate(map(int, input().split())):
        start = max(0, i - size)
        reach[start] = max(reach[start], i + size)
    heaters = warm = farthest = 0
    for place in range(n):
        farthest = max(farthest, reach[place])
        if place < warm:
            continue
        if farthest == warm:
            print(-1)
            return
        warm = farthest
        heaters += 1
    print(heaters)


main()
