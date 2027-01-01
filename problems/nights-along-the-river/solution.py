def main():
    n, least, most = map(int, input().split())
    places = input().strip()
    possible = [0] * n
    possible[0] = 1
    near = 0
    for i in range(1, n):
        if i >= least:
            near += possible[i - least]
        if i > most:
            near -= possible[i - most - 1]
        if near and places[i] == ".":
            possible[i] = 1
    print(sum(possible) - 1)


main()
