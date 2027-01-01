def main():
    n = int(input())
    gloves = list(map(int, input().split()))
    leader = list(range(n + 1))

    def find(kind):
        while leader[kind] != kind:
            leader[kind] = leader[leader[kind]]
            kind = leader[kind]
        return kind

    swaps = 0
    for box in range(n):
        a = find(gloves[2 * box])
        b = find(gloves[2 * box + 1])
        if a != b:
            leader[a] = b
            swaps += 1
    print(swaps)


main()
