def main():
    _, current = map(int, input().split())
    heights = [0] + list(map(int, input().split()))
    following = [0] + list(map(int, input().split()))
    kept = []
    while current:
        while kept and heights[kept[-1]] < heights[current]:
            kept.pop()
        kept.append(current)
        current = following[current]
    print(*kept)


main()
