def main():
    ring = input().strip()
    n = len(ring)
    ring += ring
    i, j, k = 0, 1, 0
    while i < n and j < n and k < n:
        one, other = ring[i + k], ring[j + k]
        if one == other:
            k += 1
            continue
        if one > other:
            i += k + 1
        else:
            j += k + 1
        if i == j:
            j += 1
        k = 0
    print(min(i, j) + 1, n // abs(i - j) if k == n else 1)


main()
