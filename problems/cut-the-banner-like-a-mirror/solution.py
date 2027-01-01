import sys


def main():
    size, text = sys.stdin.read().split()
    mod = (1 << 61) - 1
    base = 911382323
    letters = [ord(letter) for letter in text]
    start = 0
    end = int(size) - 1
    i, j = start, end
    pieces = left = right = 0
    power = 1
    while i < j:
        left = (left * base + letters[i]) % mod
        right = (letters[j] * power + right) % mod
        power = power * base % mod
        if left == right and text[start:i + 1] == text[j:end + 1]:
            pieces += 2
            start = i + 1
            end = j - 1
            left = right = 0
            power = 1
        i += 1
        j -= 1
    print(pieces + (start <= end))


main()
