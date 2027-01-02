def main():
    n, start = map(int, input().split())
    above = [0, 0] + list(map(int, input().split()))
    size = [1] * (n + 1)
    for room in range(n, 1, -1):
        size[above[room]] += size[room]
    best = above[start]
    most = n - size[start]
    for room in range(start + 1, n + 1):
        if above[room] == start and size[room] > most:
            best = room
            most = size[room]
    print(best, most)


main()
