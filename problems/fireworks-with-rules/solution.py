import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    arrows = []
    for i in range(2, len(data), 4):
        a, b, d = map(int, data[i + 1 : i + 4])
        arrows.append((a, b, d) if data[i] == "min" else (b, a, -d))

    times = [0] * (n + 1)
    for _ in range(n):
        changed = False
        for start, end, gap in arrows:
            earliest = times[start] + gap
            if earliest > times[end]:
                times[end] = earliest
                changed = True
        if not changed:
            print(*times[1:])
            return
    print("impossible")


main()
