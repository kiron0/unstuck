def main():
    letters = [ord(letter) - 97 for letter in input().strip()]
    table = [
        [abs(a // 6 - b // 6) + abs(a % 6 - b % 6) for a in range(26)] + [0]
        for b in range(26)
    ]
    costs = [float("inf")] * 26 + [0]
    for last, following in zip(letters, letters[1:]):
        near = table[following]
        step = near[last]
        best = min(a + b for a, b in zip(near, costs))
        costs = [cost + step for cost in costs]
        costs[last] = min(costs[last], best)
    print(min(costs))


main()
