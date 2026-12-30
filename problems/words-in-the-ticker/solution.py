import sys


def main():
    line, _, *words = sys.stdin.read().split()
    answers = []
    for word in words:
        place = 0
        for letter in word:
            place = line.find(letter, place) + 1
            if not place:
                break
        answers.append(place)
    print("\n".join(map(str, answers)))


main()
