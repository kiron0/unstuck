import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    start_of, end_of, kind = data[2::3], data[3::3], data[4::3]
    around = [[] for _ in range(n + 1)]
    surplus = [0] * (n + 1)
    for street in range(m):
        around[start_of[street]].append(street)
        around[end_of[street]].append(street)
        surplus[start_of[street]] += 1
        surplus[end_of[street]] -= 1

    seen = {start_of[0]}
    waiting = [start_of[0]]
    for place in waiting:
        for street in around[place]:
            for other in (start_of[street], end_of[street]):
                if other not in seen:
                    seen.add(other)
                    waiting.append(other)
    if any(place not in seen for place in start_of) or any(value % 2 for value in surplus):
        print("no")
        return

    def repair(start):
        reached_by = {start: -1}
        waiting = [start]
        for place in waiting:
            if surplus[place] < 0:
                surplus[start] -= 2
                surplus[place] += 2
                while place != start:
                    street = reached_by[place]
                    place = start_of[street]
                    start_of[street], end_of[street] = end_of[street], place
                return True
            for street in around[place]:
                if start_of[street] == place and kind[street] == 2 and end_of[street] not in reached_by:
                    reached_by[end_of[street]] = street
                    waiting.append(end_of[street])
        return False

    for place in range(1, n + 1):
        while surplus[place] > 0:
            if not repair(place):
                print("no")
                return
    print("yes")


main()
