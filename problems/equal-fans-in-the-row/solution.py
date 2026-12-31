def main():
    row = input().strip()
    first = {0: 0}
    total = longest = start = 0
    for i, fan in enumerate(row, 1):
        total += 1 if fan == "R" else -1
        length = i - first.setdefault(total, i)
        if length > longest:
            longest = length
            start = i - length + 1
    print(longest, start)


main()
