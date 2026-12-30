import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    temperatures = data[2 : 2 + n]
    keys = [temperature * n + night for night, temperature in enumerate(temperatures)]
    table = [keys]
    length = 1
    while length * 2 <= n:
        last = table[-1]
        table.append([one if one < other else other for one, other in zip(last, last[length:])])
        length *= 2

    out = []
    for i in range(2 + n, len(data), 2):
        first, last = data[i] - 1, data[i + 1]
        level = (last - first).bit_length() - 1
        row = table[level]
        temperature, night = divmod(min(row[first], row[last - (1 << level)]), n)
        out.append(f"{night + 1} {temperature}")
    print("\n".join(out))


main()
