import sys


def main():
    scarf, _, *words = sys.stdin.read().split()
    children = [{}]
    last = []
    for word in words:
        node = 0
        for letter in word:
            child = children[node].get(letter)
            if child is None:
                child = len(children)
                children[node][letter] = child
                children.append({})
            node = child
        last.append(node)

    link = [0] * len(children)
    order = [0]
    for node in order:
        for letter, child in children[node].items():
            order.append(child)
            if node:
                other = link[node]
                while other and letter not in children[other]:
                    other = link[other]
                link[child] = children[other].get(letter, 0)

    seen = [0] * len(children)
    node = 0
    for letter in scarf:
        while node and letter not in children[node]:
            node = link[node]
        node = children[node].get(letter, 0)
        seen[node] += 1
    for node in reversed(order[1:]):
        seen[link[node]] += seen[node]

    print("\n".join(str(seen[node]) for node in last))


main()
