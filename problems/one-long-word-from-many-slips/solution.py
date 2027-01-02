import sys


def main():
    slips = sys.stdin.read().split()[1:]
    word = []
    for slip in slips:
        text = slip + "#" + "".join(word[-len(slip):])
        border = [0] * len(text)
        length = 0
        for i in range(1, len(text)):
            letter = text[i]
            while length and letter != text[length]:
                length = border[length - 1]
            if letter == text[length]:
                length += 1
            border[i] = length
        word.extend(slip[border[-1]:])
    print("".join(word))


main()
