import sys


def main():
    n, k, c, *heavy = map(int, sys.stdin.read().split())
    heavy.sort(reverse=True)

    weight = [0] * k
    boxes = [0] * k
    best = sum(heavy) + 1

    def place(i):
        nonlocal best
        if i == n:
            best = max(weight)
            return
        box = heavy[i]
        tried = set()
        for van in range(k):
            look = (weight[van], boxes[van])
            if boxes[van] == c or weight[van] + box >= best or look in tried:
                continue
            tried.add(look)
            weight[van] += box
            boxes[van] += 1
            place(i + 1)
            weight[van] -= box
            boxes[van] -= 1

    place(0)
    print(best)


main()
