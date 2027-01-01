import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    word = data[2]
    parent = list(range(n))

    def find(place):
        while parent[place] != place:
            parent[place] = parent[parent[place]]
            place = parent[place]
        return place

    for a, b in zip(map(int, data[3::2]), map(int, data[4::2])):
        parent[find(a - 1)] = find(b - 1)

    places = [[] for _ in range(n)]
    for i in range(n):
        places[find(i)].append(i)
    result = [""] * n
    for group in places:
        for i, letter in zip(group, sorted(word[i] for i in group)):
            result[i] = letter
    print("".join(result))


main()
