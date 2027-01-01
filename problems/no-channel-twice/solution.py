import sys


def main():
    _, *radios = map(int, sys.stdin.buffer.read().split())
    busy = start = longest = 0
    for i, radio in enumerate(radios):
        while busy & radio:
            busy -= radios[start]
            start += 1
        busy += radio
        if i - start >= longest:
            longest = i - start + 1
    print(longest)


main()
