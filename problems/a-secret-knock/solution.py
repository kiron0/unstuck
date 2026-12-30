import sys


def main():
    row, sign = sys.stdin.read().split()
    n = len(sign)
    sign += "#"
    border = [0] * (n + 1)
    same = 0
    for i in range(1, n):
        while same and sign[same] != sign[i]:
            same = border[same]
        if sign[same] == sign[i]:
            same += 1
        border[i + 1] = same

    same = places = chosen = free = 0
    for i, sound in enumerate(row, 1):
        while same and sign[same] != sound:
            same = border[same]
        if sign[same] == sound:
            same += 1
        if same == n:
            places += 1
            if i - n >= free:
                chosen += 1
                free = i
    print(places, chosen)


main()
