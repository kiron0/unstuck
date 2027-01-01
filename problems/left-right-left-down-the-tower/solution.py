import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    via_left = [0] * (n + 1)
    via_right = [0] * (n + 1)
    for i in range(1, n + 1):
        left = data[2 * i - 1]
        right = data[2 * i]
        if left:
            via_left[left] = via_right[i] + 1
        if right:
            via_right[right] = via_left[i] + 1
    print(max(max(via_left), max(via_right)))


main()
