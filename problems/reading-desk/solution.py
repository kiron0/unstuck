from collections import OrderedDict


def main():
    n, k = map(int, input().split())
    desk = OrderedDict()
    answers = []
    for book in map(int, input().split()):
        leaving = 0
        if book in desk:
            desk.move_to_end(book)
        else:
            if len(desk) == k:
                leaving, _ = desk.popitem(last=False)
            desk[book] = True
        answers.append(leaving)

    print("\n".join(map(str, answers)))


main()
