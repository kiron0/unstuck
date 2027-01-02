import sys
from heapq import heappush, heapreplace


def main():
    names = sys.stdin.read().split()[1:]
    children = [{}]
    above = [0]
    depth = [0]
    is_name = [False]
    for name in names:
        node = 0
        for letter in name:
            following = children[node].get(letter)
            if following is None:
                following = children[node][letter] = len(children)
                children.append({})
                above.append(node)
                depth.append(depth[node] + 1)
                is_name.append(False)
            node = following
        is_name[node] = True
    heaps = [None] * len(children)
    for node in range(len(children) - 1, 0, -1):
        heap = heaps[node] or []
        if is_name[node]:
            heappush(heap, -depth[node])
        else:
            heapreplace(heap, -depth[node])
        other = heaps[above[node]]
        if other is None:
            other = heap
        else:
            if len(other) < len(heap):
                heap, other = other, heap
            for item in heap:
                heappush(other, item)
        heaps[above[node]] = other
        heaps[node] = None
    print(-sum(heaps[0]))


main()
