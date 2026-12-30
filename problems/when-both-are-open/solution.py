import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    times = list(zip(data[2::2], data[3::2]))
    library, cafe = times[:n], times[n:]

    both = []
    i = j = 0
    while i < n and j < m:
        start = max(library[i][0], cafe[j][0])
        end = min(library[i][1], cafe[j][1])
        if start < end:
            both.append(f"{start} {end}")
        if library[i][1] < cafe[j][1]:
            i += 1
        else:
            j += 1

    print(len(both))
    if both:
        print("\n".join(both))


main()
