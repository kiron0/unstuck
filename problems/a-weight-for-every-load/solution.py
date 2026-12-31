import sys


def main():
    n, most, *weights = map(int, sys.stdin.read().split())
    weights.sort()
    following = 0
    reach = 0
    bought = 0
    while reach < most:
        if following < n and weights[following] <= reach + 1:
            reach += weights[following]
            following += 1
        else:
            reach += reach + 1
            bought += 1
    print(bought)


main()
