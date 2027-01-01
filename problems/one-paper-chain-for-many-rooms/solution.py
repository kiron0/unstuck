import sys


def main():
    n, k, ring, *behind = map(int, sys.stdin.read().split())
    following = [0] + behind
    starts = []
    left = n
    for rooms in range(k, 0, -1):
        size = (left + rooms - 1) // rooms
        starts.append(ring)
        for _ in range(size - 1):
            ring = following[ring]
        following[ring], ring = 0, following[ring]
        left -= size
    print(*starts)
    print(*following[1:])


main()
