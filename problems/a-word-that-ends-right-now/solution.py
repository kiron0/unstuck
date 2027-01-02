def main():
    n = int(input())
    root = {}
    for _ in range(n):
        node = root
        for letter in reversed(input()):
            node = node.setdefault(letter, {})
        node["end"] = True
    text = input()
    answers = []
    for end in range(len(text)):
        node = root
        longest = 0
        for i in range(end, -1, -1):
            node = node.get(text[i])
            if node is None:
                break
            if "end" in node:
                longest = end - i + 1
        answers.append(longest)
    print(*answers)


main()
