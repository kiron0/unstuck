import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    one = data[3 : 3 + n]
    two = data[3 + n : 3 + n + m]
    rest = iter(data[3 + n + m :])
    answers = []
    for a, b, c, d, k in zip(rest, rest, rest, rest, rest):
        a -= 1
        c -= 1
        low = max(0, k - d + c)
        high = min(k, b - a)
        end = c + k - 1
        while low < high:
            x = (low + high) // 2
            if one[a + x] < two[end - x]:
                low = x + 1
            else:
                high = x
        if low == 0:
            answers.append(two[end])
        elif low == k:
            answers.append(one[a + k - 1])
        else:
            answers.append(max(one[a + low - 1], two[end - low]))
    print("\n".join(map(str, answers)))


main()
