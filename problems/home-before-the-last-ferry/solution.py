from heapq import heappop, heappush


def main():
    n, m, limit = map(int, input().split())
    fees = [0] + list(map(int, input().split()))
    roads = [[] for _ in range(n + 1)]
    for _ in range(m):
        a, b, minutes = map(int, input().split())
        roads[a].append((b, minutes))
        roads[b].append((a, minutes))
    fastest = [limit + 1] * (n + 1)
    waiting = [(fees[1], 0, 1)]
    while waiting:
        paid, minute, town = heappop(waiting)
        if minute >= fastest[town]:
            continue
        if town == n:
            print(paid)
            return
        fastest[town] = minute
        for neighbour, minutes in roads[town]:
            if minute + minutes < fastest[neighbour]:
                heappush(waiting, (paid + fees[neighbour], minute + minutes, neighbour))
    print(-1)


main()
