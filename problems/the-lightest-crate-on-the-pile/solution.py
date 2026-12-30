import sys


def main():
    _, *lines = sys.stdin.read().splitlines()
    lows = []
    for line in lines:
        if line == "ask":
            print(lows[-1] if lows else "none")
        elif line == "take":
            lows.pop()
        else:
            weight = int(line[4:])
            lows.append(min(weight, lows[-1]) if lows else weight)


main()
