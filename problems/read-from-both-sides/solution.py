import sys


def main():
    _, *words = sys.stdin.read().split()
    places = set(words)
    lengths = sorted({len(word) for word in words})
    pairs = 0
    for word in words:
        turned = word[::-1]
        size = len(word)
        if turned != word and turned in places:
            pairs += 1
        for cut in lengths:
            if cut >= size:
                break
            if turned[size - cut :] in places and word[cut:] == turned[: size - cut]:
                pairs += 1
            if turned[:cut] in places and word[: size - cut] == turned[cut:]:
                pairs += 1
    print(pairs)


main()
