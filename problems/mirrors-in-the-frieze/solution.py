import sys


def main():
    row = sys.stdin.read().strip()
    size = [-1, 0]
    link = [0, 0]
    count = [0, 0]
    larger = [{}, {}]
    longest = 1
    for end, tile in enumerate(row):
        inner = longest
        while True:
            start = end - size[inner] - 1
            if start >= 0 and row[start] == tile:
                break
            inner = link[inner]
        if tile not in larger[inner]:
            other = 1
            if inner:
                part = link[inner]
                while row[end - size[part] - 1] != tile:
                    part = link[part]
                other = larger[part][tile]
            larger[inner][tile] = len(size)
            size.append(size[inner] + 2)
            link.append(other)
            count.append(0)
            larger.append({})
        longest = larger[inner][tile]
        count[longest] += 1
    value = 0
    for part in range(len(size) - 1, 1, -1):
        count[link[part]] += count[part]
        value = max(value, count[part] * size[part])
    print(len(size) - 2, value)


main()
