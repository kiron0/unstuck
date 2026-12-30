import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    ropes = []
    tied = {}
    for i in range(q):
        sign, a, b = data[2 + 3 * i : 5 + 3 * i]
        rope = (min(int(a), int(b)), max(int(a), int(b)))
        if sign == "+":
            tied[rope] = i
        else:
            ropes.append((*rope, tied.pop(rope), i - 1))
    ropes += [(*rope, start, q - 1) for rope, start in tied.items()]

    leader = list(range(n + 1))
    size = [1] * (n + 1)
    joined = []
    groups = []

    def visit(low, high, ropes):
        before = len(joined)
        rest = []
        for rope in ropes:
            a, b, start, end = rope
            if start > low or end < high:
                rest.append(rope)
                continue
            while leader[a] != a:
                a = leader[a]
            while leader[b] != b:
                b = leader[b]
            if a == b:
                continue
            if size[a] < size[b]:
                a, b = b, a
            leader[b] = a
            size[a] += size[b]
            joined.append(b)
        if low == high:
            groups.append(n - len(joined))
        elif not rest:
            groups.extend([n - len(joined)] * (high - low + 1))
        else:
            middle = (low + high) // 2
            visit(low, middle, [rope for rope in rest if rope[2] <= middle])
            visit(middle + 1, high, [rope for rope in rest if rope[3] > middle])
        while len(joined) > before:
            b = joined.pop()
            size[leader[b]] -= size[b]
            leader[b] = b

    visit(0, q - 1, ropes)
    print("\n".join(map(str, groups)))


main()
