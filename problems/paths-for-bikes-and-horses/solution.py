import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    paths = [[], [], [], []]
    for kind, a, b in zip(data[2::3], data[3::3], data[4::3]):
        paths[kind].append((a, b))

    def join_all(leader, links):
        joined = 0
        for a, b in links:
            while leader[a] != a:
                leader[a] = a = leader[leader[a]]
            while leader[b] != b:
                leader[b] = b = leader[leader[b]]
            if a != b:
                leader[a] = b
                joined += 1
        return joined

    shared = list(range(n + 1))
    common = join_all(shared, paths[3])
    bikes = join_all(shared[:], paths[1])
    horses = join_all(shared[:], paths[2])
    if common + bikes == common + horses == n - 1:
        print(m - common - bikes - horses)
    else:
        print(-1)


main()
