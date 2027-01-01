import sys


def main():
    _, *numbers = map(int, sys.stdin.buffer.read().split())
    chairs = []
    places = {}
    answers = []
    for kind, value in zip(numbers[::2], numbers[1::2]):
        if kind == 3:
            answers.append(chairs[value - 1] if value <= len(chairs) else 0)
        elif kind == 1:
            if value not in places:
                places[value] = len(chairs)
                chairs.append(value)
        elif value in places:
            last = chairs[-1]
            places[last] = places[value]
            chairs[places[value]] = last
            del places[value]
            chairs.pop()
    print("\n".join(map(str, answers)))


main()
