import sys


def main():
    n, money, *values = map(int, sys.stdin.read().split())
    things = list(zip(values[::3], values[1::3], values[2::3]))

    def works(pots):
        left = money
        for need, stock, price in things:
            missing = need * pots - stock
            if missing > 0:
                left -= missing * price
                if left < 0:
                    return False
        return True

    low = 0
    high = min((stock + money // price) // need for need, stock, price in things)
    while low < high:
        middle = (low + high + 1) // 2
        if works(middle):
            low = middle
        else:
            high = middle - 1
    print(low)


main()
