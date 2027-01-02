def main():
    input()
    mine = list(map(int, input().split()))
    theirs = list(map(int, input().split()))
    sums = sorted(map(int.__add__, mine, theirs), reverse=True)
    print(sum(sums[::2]) - sum(theirs))


main()
