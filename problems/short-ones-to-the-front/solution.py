import sys


def main():
    n, mark, first, *numbers = map(int, sys.stdin.buffer.read().split())
    heights = [0] + numbers[:n]
    following = [0] + numbers[n:]
    line = []
    child = first
    while child:
        line.append(child)
        child = following[child]
    line.sort(key=lambda child: heights[child] >= mark)
    for child, behind in zip(line, line[1:] + [0]):
        following[child] = behind
    print(line[0])
    print(*following[1:])


main()
