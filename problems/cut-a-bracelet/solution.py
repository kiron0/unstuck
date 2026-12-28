from collections import Counter


def main():
    ring = input().strip()
    order = input().strip()
    m = len(order)

    missing = Counter(order)
    missing.subtract(ring[:m])
    wrong = sum(count != 0 for count in missing.values())

    pieces = 0
    for leaves, enters in zip(ring, ring[m:] + ring[:m]):
        if wrong == 0:
            pieces += 1
        if leaves != enters:
            wrong += (missing[leaves] == 0) - (missing[leaves] == -1)
            missing[leaves] += 1
            wrong += (missing[enters] == 0) - (missing[enters] == 1)
            missing[enters] -= 1

    print(pieces)


main()
