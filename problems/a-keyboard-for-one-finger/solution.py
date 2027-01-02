from collections import Counter


def main():
    k = int(input())
    word = input().strip()
    pairs = [[0] * k for _ in range(k)]
    for (a, b), count in Counter(zip(word, word[1:])).items():
        if a != b:
            pairs[ord(a) - 97][ord(b) - 97] += count
            pairs[ord(b) - 97][ord(a) - 97] += count
    price = [0] * (1 << k)
    way = [0] * (1 << k)
    for group in range(1, 1 << k):
        letter = group.bit_length() - 1
        row = pairs[letter]
        cost = price[group ^ (1 << letter)]
        best = float("inf")
        for other in range(k):
            if group >> other & 1:
                cost -= row[other]
                before = way[group ^ (1 << other)]
                if before < best:
                    best = before
            else:
                cost += row[other]
        price[group] = cost
        way[group] = best + cost
    print(way[-1])


main()
