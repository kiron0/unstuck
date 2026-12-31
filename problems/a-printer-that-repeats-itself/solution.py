import sys


def main():
    code, _, *numbers = sys.stdin.read().split()
    places = list(map(int, numbers))
    last = max(places)

    lengths = []
    length = 0
    for sign in code:
        length = length + 1 if sign.isalpha() else length * int(sign)
        lengths.append(length)
        if length >= last:
            break

    word = []
    for place in places:
        for i in range(len(lengths) - 1, -1, -1):
            if code[i].isalpha():
                if lengths[i] == place:
                    word.append(code[i])
                    break
            else:
                place = (place - 1) % lengths[i - 1] + 1
    print("".join(word))


main()
