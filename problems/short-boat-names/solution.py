def main():
    n, m = map(int, input().split())
    name = input().strip()

    spare = n - m
    kept = []
    for letter in name:
        while spare and kept and kept[-1] > letter:
            kept.pop()
            spare -= 1
        kept.append(letter)

    print("".join(kept[:m]))


main()
