from collections import Counter


def main():
    left = list(Counter(input().strip()).values())
    kinds = range(len(left))

    def words():
        count = 0
        for kind in kinds:
            if left[kind]:
                left[kind] -= 1
                count += 1 + words()
                left[kind] += 1
        return count

    print(words())


main()
