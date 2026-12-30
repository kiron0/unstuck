def main():
    garland = input().strip()
    least = [0]
    ways = [1]
    starts = []
    for i, letter in enumerate(garland):
        starts = [left - 1 for left in starts if left and garland[left - 1] == letter]
        starts.append(i)
        pieces = min(least[left] for left in starts)
        least.append(pieces + 1)
        ways.append(sum(ways[left] for left in starts if least[left] == pieces) % 1000000007)
        starts.append(i + 1)
    print(least[-1] - 1, ways[-1])


main()
