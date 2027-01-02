def main():
    n, k = map(int, input().split())
    players = list(map(int, input().split()))
    equal = 0
    smaller = float("-inf")
    for place in range(33, -1, -1):
        value = 1 << place
        ones = sum(1 for player in players if player & value)
        zero = ones * value
        one = (n - ones) * value
        smaller += max(one, zero)
        if k & value:
            smaller = max(smaller, equal + zero)
            equal += one
        else:
            equal += zero
    print(int(max(equal, smaller)))


main()
