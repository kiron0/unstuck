def main():
    _, m = map(int, input().split())
    lanterns = list(map(int, input().split()))
    largest = max(lanterns)
    rest = sum(lanterns) - largest
    print(rest + min(largest, m * (rest + 1)))


main()
