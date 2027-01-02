def main():
    n, q = map(int, input().split())
    games = list(map(int, input().split()))
    size = n + q
    tree = [0] * (size + 1)
    for i in range(q + 1, size + 1):
        tree[i] += 1
    for i in range(1, size + 1):
        parent = i + (i & -i)
        if parent <= size:
            tree[parent] += tree[i]
    place = list(range(q, size + 1))
    answers = []
    for round_number, game in enumerate(games):
        position = place[game]
        above = 0
        i = position - 1
        while i > 0:
            above += tree[i]
            i &= i - 1
        answers.append(above)
        while position <= size:
            tree[position] -= 1
            position += position & -position
        position = place[game] = q - round_number
        while position <= size:
            tree[position] += 1
            position += position & -position
    print(*answers)


main()
