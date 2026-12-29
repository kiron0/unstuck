import sys


def common(text):
    n = len(text)
    fit = [0] * n
    start = end = 0
    text += "$"
    for i in range(1, n):
        length = min(fit[i - start], end - i) if i < end else 0
        if i + length >= end:
            while text[length] == text[i + length]:
                length += 1
            start, end = i, i + length
        fit[i] = length
    return fit


def main():
    word, diary = sys.stdin.read().split()
    size = len(word)
    places = len(diary) - size + 1
    left = common(word + "#" + diary)[size + 1 :]
    right = common(word[::-1] + "#" + diary[::-1])[size + 1 :]
    exact = smudged = 0
    for place in range(places):
        if left[place] == size:
            exact += 1
        elif left[place] + right[places - 1 - place] == size - 1:
            smudged += 1
    print(exact, smudged)


main()
