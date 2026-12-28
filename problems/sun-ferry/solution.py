def main():
    input()
    gains = map(int, input().split())
    needs = map(int, input().split())

    start = 1
    charge = total = 0
    for harbour, (gain, need) in enumerate(zip(gains, needs), 1):
        total += gain - need
        charge += gain - need
        if charge < 0:
            start = harbour + 1
            charge = 0

    print(start if total >= 0 else -1)


main()
