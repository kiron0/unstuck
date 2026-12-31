import sys


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    value = [0] + numbers[::3]
    lefts = [0] + numbers[1::3]
    rights = [0] + numbers[2::3]
    order = [1]
    for room in order:
        if lefts[room]:
            order.append(lefts[room])
        if rights[room]:
            order.append(rights[room])

    reports = [None] * (n + 1)
    best = None
    for room in reversed(order):
        low = high = total = value[room]
        left, right = lefts[room], rights[room]
        if left:
            report = reports[left]
            if report is None or report[1] >= value[room]:
                continue
            low = report[0]
            total += report[2]
        if right:
            report = reports[right]
            if report is None or report[0] <= value[room]:
                continue
            high = report[1]
            total += report[2]
        reports[room] = (low, high, total)
        if best is None or total > best:
            best = total
    print(best)


main()
