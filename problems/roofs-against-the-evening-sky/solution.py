import sys
from heapq import heappop, heappush


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    houses = sorted(zip(data[1::3], data[2::3], data[3::3]))
    places = sorted({place for left, right, _ in houses for place in (left, right)})
    heap = []
    changes = []
    begun = height = 0
    for place in places:
        while begun < len(houses) and houses[begun][0] == place:
            _, right, tall = houses[begun]
            heappush(heap, (-tall, right))
            begun += 1
        while heap and heap[0][1] <= place:
            heappop(heap)
        top = -heap[0][0] if heap else 0
        if top != height:
            height = top
            changes.append(f"{place} {height}")
    print(len(changes))
    print("\n".join(changes))


main()
