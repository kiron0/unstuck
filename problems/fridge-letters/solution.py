from math import factorial


def orders(letters):
    result = factorial(len(letters))
    for letter in set(letters):
        result //= factorial(letters.count(letter))
    return result


def without(letters, letter):
    i = letters.index(letter)
    return letters[:i] + letters[i + 1 :]


def main():
    word = input().strip()
    k = int(input())

    place = 1
    hand = "".join(sorted(word))
    for real in word:
        place += sum(orders(without(hand, letter)) for letter in set(hand) if letter < real)
        hand = without(hand, real)
    print(place)

    found = ""
    hand = "".join(sorted(word))
    while hand:
        for letter in sorted(set(hand)):
            block = orders(without(hand, letter))
            if k <= block:
                break
            k -= block
        found += letter
        hand = without(hand, letter)
    print(found)


main()
