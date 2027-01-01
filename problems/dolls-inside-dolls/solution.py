import sys


def main():
    mod = 1000000007
    row = sys.stdin.read().split()[1]
    powers = [1]
    for _ in range(len(row) // 2):
        powers.append(powers[-1] * 2 % mod)

    depth = 0
    total = 0
    before = ""
    for sign in row:
        if sign == "(":
            depth += 1
        else:
            depth -= 1
            if before == "(":
                total += powers[depth]
        before = sign
    print(total % mod)


main()
