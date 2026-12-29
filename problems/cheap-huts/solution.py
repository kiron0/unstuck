from collections import deque


def main():
    n, k = map(int, input().split())
    prices = map(int, input().split())

    total = [0] + [-1] * n
    queue = deque([0])
    for hut, price in enumerate(prices, 1):
        if queue and queue[0] < hut - k:
            queue.popleft()
        if price < 0 or not queue:
            continue
        total[hut] = total[queue[0]] + price
        while queue and total[queue[-1]] >= total[hut]:
            queue.pop()
        queue.append(hut)

    print(total[n])


main()
