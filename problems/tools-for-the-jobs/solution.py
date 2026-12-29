import sys


def main():
    lines = [list(map(int, line.split())) for line in sys.stdin.read().strip().split("\n")]
    n, m = lines[0]
    left = lines[1]
    pays = [line[0] for line in lines[2:]]
    needs = [[tool - 1 for tool in line[2:]] for line in lines[2:]]
    given = [{} for _ in range(m)]
    profit = sum(pays)

    for start in range(n):
        while pays[start]:
            before = {start: None}
            queue = [start]
            found = None
            seen = [None] * m
            for job in queue:
                for tool in needs[job]:
                    if seen[tool] is not None:
                        continue
                    seen[tool] = job
                    if left[tool]:
                        found = tool
                        break
                    for other, amount in given[tool].items():
                        if amount and other not in before:
                            before[other] = tool
                            queue.append(other)
                if found is not None:
                    break
            if found is None:
                break

            way = []
            tool = found
            while tool is not None:
                job = seen[tool]
                way.append((job, tool))
                tool = before[job]
            push = min(pays[start], left[found])
            for i in range(len(way) - 1):
                push = min(push, given[way[i + 1][1]][way[i][0]])
            for i, (job, tool) in enumerate(way):
                given[tool][job] = given[tool].get(job, 0) + push
                if i + 1 < len(way):
                    given[way[i + 1][1]][job] -= push
            left[found] -= push
            pays[start] -= push
            profit -= push

    print(profit)


main()
