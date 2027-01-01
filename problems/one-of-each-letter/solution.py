import sys


def main():
    sign = sys.stdin.read().strip()
    name = []
    while sign:
        border = min(sign.rindex(letter) for letter in set(sign))
        letter = min(sign[: border + 1])
        name.append(letter)
        sign = sign[sign.index(letter):].replace(letter, "")
    print("".join(name))


main()
