from collections import Counter


def main():
    k = int(input())
    signs = [input() for _ in range(k)]
    text = input()
    width = len(signs[0])
    needed = Counter(signs)
    places = 0
    for beginning in range(width):
        words = [text[i:i + width] for i in range(beginning, len(text) - width + 1, width)]
        room = dict(needed)
        left = 0
        for right, word in enumerate(words):
            if word not in room:
                while left < right:
                    room[words[left]] += 1
                    left += 1
                left = right + 1
                continue
            room[word] -= 1
            while room[word] < 0:
                room[words[left]] += 1
                left += 1
            places += right - left + 1 == k
    print(places)


main()
