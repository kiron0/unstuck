def main():
    digits = input().strip()
    n = len(digits)
    ways = 0
    for first in range(1, n):
        if first > 1 and digits[0] == "0":
            break
        for second in range(first + 1, n):
            if second - first > 1 and digits[first] == "0":
                break
            a, b = int(digits[:first]), int(digits[first:second])
            place = second
            while place < n:
                total = str(a + b)
                if not digits.startswith(total, place):
                    break
                place += len(total)
                a, b = b, a + b
            else:
                ways += 1
    print(ways)


main()
