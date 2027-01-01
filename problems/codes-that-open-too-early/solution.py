import sys


def main():
    _, *codes = sys.stdin.read().split()
    known = set(codes)
    print(sum(any(code[:length] in known for length in range(1, len(code))) for code in codes))


main()
