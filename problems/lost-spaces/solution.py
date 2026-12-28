def main():
    text = input().strip()
    root = {}
    for _ in range(int(input())):
        node = root
        for letter in input().strip():
            node = node.setdefault(letter, {})
        node["end"] = True

    length = len(text)
    fewest = [length + 1] * length + [0]
    ways = [0] * length + [1]
    for start in range(length - 1, -1, -1):
        node = root
        best, count = length + 1, 0
        for end in range(start + 1, length + 1):
            node = node.get(text[end - 1])
            if node is None:
                break
            if "end" in node:
                words = fewest[end] + 1
                if words < best:
                    best, count = words, ways[end]
                elif words == best:
                    count += ways[end]
        fewest[start] = best
        ways[start] = count % 1000000007

    print(-1 if fewest[0] > length else f"{fewest[0]} {ways[0]}")


main()
