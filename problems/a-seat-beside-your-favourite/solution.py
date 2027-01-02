def main():
    n = int(input())
    favourite = [0] + list(map(int, input().split()))
    fans = [0] * (n + 1)
    for person in favourite[1:]:
        fans[person] += 1

    chain = [1] * (n + 1)
    done = [False] * (n + 1)
    ends = [person for person in range(1, n + 1) if fans[person] == 0]
    for person in ends:
        following = favourite[person]
        done[person] = True
        chain[following] = max(chain[following], chain[person] + 1)
        fans[following] -= 1
        if fans[following] == 0:
            ends.append(following)

    largest = pairs = 0
    for guest in range(1, n + 1):
        ring = 0
        at = guest
        while not done[at]:
            done[at] = True
            ring += 1
            at = favourite[at]
        if ring == 2:
            pairs += chain[guest] + chain[favourite[guest]]
        largest = max(largest, ring)
    print(max(largest, pairs))


main()
