import sys


def main():
    rows = [list(map(int, line.split())) for line in sys.stdin.read().strip().split("\n")]
    n, _, start, goal = rows[0]
    lines = [row[1:] for row in rows[1:]]
    lines_at = [[] for _ in range(n + 1)]
    for line, stops in enumerate(lines):
        for stop in stops:
            lines_at[stop].append(line)

    tickets = [-1] * (n + 1)
    used = [False] * len(lines)
    tickets[start] = 0
    queue = [start]
    for stop in queue:
        for line in lines_at[stop]:
            if used[line]:
                continue
            used[line] = True
            for following in lines[line]:
                if tickets[following] < 0:
                    tickets[following] = tickets[stop] + 1
                    queue.append(following)
    print(tickets[goal])


main()
