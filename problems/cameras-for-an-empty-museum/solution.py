import sys


def main():
    sys.setrecursionlimit(30000)
    h, w = map(int, input().split())
    grid = [input().strip() for _ in range(h)]
    links = []
    down_at = [0] * w
    down = 0
    for row in range(h):
        for column in range(w):
            if column == 0 or grid[row][column - 1] == "#":
                links.append([])
            if row == 0 or grid[row - 1][column] == "#":
                down_at[column] = down
                down += 1
            if grid[row][column] == ".":
                links[-1].append(down_at[column])

    partner = [-1] * down
    matched = [False] * len(links)
    visited = [False] * len(links)

    def find_partner(stretch):
        visited[stretch] = True
        for other in links[stretch]:
            owner = partner[other]
            if owner == -1 or not visited[owner] and find_partner(owner):
                partner[other] = stretch
                return True
        return False

    pairs = 0
    before = -1
    while before != pairs:
        before = pairs
        for stretch in range(len(links)):
            visited[stretch] = False
        for stretch in range(len(links)):
            if not matched[stretch] and not visited[stretch] and find_partner(stretch):
                matched[stretch] = True
                pairs += 1
    print(pairs)


main()
