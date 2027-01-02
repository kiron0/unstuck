def main():
    _, m = map(int, input().split())
    jars = sorted(map(int, input().split()), reverse=True)[:m]
    wishes = list(map(int, input().split()))
    wanted = [sum(wish for child, wish in enumerate(wishes) if group >> child & 1) for group in range(1 << m)]
    possible = {0}
    for sweets in jars:
        fitting = [part for part in range(1, 1 << m) if wanted[part] <= sweets]
        possible |= {group | part for group in possible for part in fitting if not group & part}
    print(max(bin(group).count("1") for group in possible))


main()
