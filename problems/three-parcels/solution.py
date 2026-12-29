def main():
    n, x = map(int, input().split())
    weights = sorted(map(int, input().split()))

    below, above = float("-inf"), float("inf")
    for first in range(n - 2):
        left, right = first + 1, n - 1
        wanted = x - weights[first]
        low, high = float("-inf"), float("inf")
        while left < right:
            pair = weights[left] + weights[right]
            if pair < wanted:
                if pair > low:
                    low = pair
                left += 1
            else:
                if pair < high:
                    high = pair
                right -= 1
        below = max(below, low + weights[first])
        above = min(above, high + weights[first])

    print(below if x - below <= above - x else above)


main()
