def main():
    n = int(input())
    parts = [0, 0] + list(map(int, input().split()))
    i = 4
    while i < n + 2 and parts[i] > parts[i - 2]:
        i += 1
    if i < n + 2:
        corner = parts[i - 4]
        if parts[i] + corner >= parts[i - 2]:
            parts[i - 1] -= parts[i - 3]
        i += 1
    while i < n + 2 and parts[i] < parts[i - 2]:
        i += 1
    print(i - 1 if i < n + 2 else 0)


main()
