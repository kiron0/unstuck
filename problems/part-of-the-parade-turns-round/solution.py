def main():
    _, a, b, first = map(int, input().split())
    follower = [first] + list(map(int, input().split()))
    before = 0
    for _ in range(a - 1):
        before = follower[before]
    last = follower[before]
    for _ in range(b - a):
        moved = follower[last]
        follower[last] = follower[moved]
        follower[moved] = follower[before]
        follower[before] = moved
    print(follower[0])
    print(*follower[1:])


main()
