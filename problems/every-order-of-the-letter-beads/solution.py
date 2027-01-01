from collections import Counter


def main():
    beads = input().strip()
    counts = Counter(beads)
    kinds = sorted(counts)
    words = []

    def build(word):
        if len(word) == len(beads):
            words.append(word)
            return
        for letter in kinds:
            if counts[letter]:
                counts[letter] -= 1
                build(word + letter)
                counts[letter] += 1

    build("")
    print(len(words))
    print("\n".join(words))


main()
