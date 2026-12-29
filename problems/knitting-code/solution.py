from collections import Counter


def main():
    groups = [Counter()]
    repeats = []
    times = 0
    for sign in input().strip():
        if sign.isalpha():
            groups[-1][sign] += 1
        elif sign.isdigit():
            times = 10 * times + int(sign)
        elif sign == "(":
            repeats.append(times)
            groups.append(Counter())
            times = 0
        else:
            group = groups.pop()
            factor = repeats.pop()
            outer = groups[-1]
            for letter, count in group.items():
                outer[letter] += count * factor

    letter, count = min(groups[0].items(), key=lambda item: (-item[1], item[0]))
    print(letter, count)


main()
