def main():
    heard = input().strip()
    n = len(heard)

    match = [0] * n
    k = 0
    for i in range(1, n):
        while k > 0 and heard[i] != heard[k]:
            k = match[k - 1]
        if heard[i] == heard[k]:
            k += 1
        match[i] = k

    print(n - k)


main()
