import sys
from heapq import heappop, heappush


def search(start, roads):
    best = [10**12] * len(roads)
    best[start] = 0
    heap = [(0, start)]
    while heap:
        time, place = heappop(heap)
        if time > best[place]:
            continue
        for goal, minutes in roads[place]:
            arrive = time + minutes
            if arrive < best[goal]:
                best[goal] = arrive
                heappush(heap, (arrive, goal))
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [[] for _ in range(n + 1)]
    lines = list(zip(data[2::3], data[3::3], data[4::3]))
    for a, b, minutes in lines:
        roads[a].append((b, minutes))
        roads[b].append((a, minutes))
    before = search(1, roads)
    after = search(n, roads)
    answers = ["never"] * m
    slots = []
    for road, (a, b, minutes) in enumerate(lines):
        if before[a] > before[b]:
            a, b = b, a
        if before[a] + minutes + after[b] == before[n]:
            slots.append((before[a], before[a] + minutes, road))
    slots.sort()
    latest = 0
    for i, (start, end, road) in enumerate(slots):
        alone = latest <= start and (i + 1 == len(slots) or end <= slots[i + 1][0])
        answers[road] = "always" if alone else "sometimes"
        latest = max(latest, end)
    print("\n".join(answers))


main()
