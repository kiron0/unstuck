def main():
    input()
    never = -10**18
    full = skipped = best = never
    for points in map(int, input().split()):
        skipped = max(skipped + points, full)
        full = max(full, 0) + points
        best = max(best, full, skipped)
    print(best)


main()
