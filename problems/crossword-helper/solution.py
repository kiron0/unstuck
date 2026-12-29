import sys


def main():
    n, q, *lines = sys.stdin.read().split()
    n = int(n)

    root = {}
    for word in lines[:n]:
        node = root
        for letter in word:
            if letter not in node:
                node[letter] = {}
            node = node[letter]
        node["end"] = {}

    answers = []
    for pattern in lines[n:]:
        nodes = [root]
        for letter in pattern:
            if letter == "?":
                nodes = [child for node in nodes for key, child in node.items() if key != "end"]
            else:
                nodes = [node[letter] for node in nodes if letter in node]
        answers.append(sum("end" in node for node in nodes))

    print("\n".join(map(str, answers)))


main()
