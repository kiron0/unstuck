def main():
    n = int(input())
    waiting = list(map(int, input().split()))
    swaps = 0
    for place in range(n):
        above = 0
        for length in waiting:
            if length <= place:
                break
            above += 1
        else:
            print(-1)
            return
        swaps += above
        waiting.pop(above)
    print(swaps)


main()
