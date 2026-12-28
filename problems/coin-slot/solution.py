def main():
    _, s = map(int, input().split())
    coins = sorted(map(int, input().split()))

    fewest = [0]
    while True:
        price = len(fewest)
        least = s + 1
        for coin in coins:
            if coin > price:
                break
            if fewest[price - coin] < least:
                least = fewest[price - coin] + 1
        if least > s:
            print(price)
            return
        fewest.append(least)


main()
