def main():
    row = input().strip()
    n = len(row)

    longest = start = 0
    for centre in range(n):
        for right in (centre, centre + 1):
            low, high, wrong = centre, right, 0
            while low >= 0 and high < n:
                if row[low] != row[high]:
                    wrong += 1
                    if wrong > 1:
                        break
                low -= 1
                high += 1
            if high - low - 1 > longest:
                longest = high - low - 1
                start = low + 1

    print(longest, start + 1)


main()
