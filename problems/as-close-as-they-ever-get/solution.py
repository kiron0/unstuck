def main():
    n = int(input())
    places = list(map(int, input().split()))
    speeds = list(map(int, input().split()))
    rank = {speed: i + 1 for i, speed in enumerate(sorted(set(speeds)))}
    counts = [0] * (n + 1)
    sums = [0] * (n + 1)
    total = 0
    for place, speed in sorted(zip(places, speeds)):
        start = rank[speed]
        count = place_sum = 0
        i = start
        while i:
            count += counts[i]
            place_sum += sums[i]
            i &= i - 1
        total += count * place - place_sum
        i = start
        while i <= n:
            counts[i] += 1
            sums[i] += place
            i += i & -i
    print(total)


main()
