from collections import deque


def main():
    ring = input().strip()
    n = len(ring)
    red = deque(i for i in range(n) if ring[i] == "R")
    blue = deque(i for i in range(n) if ring[i] == "B")

    while red and blue:
        one, other = red.popleft(), blue.popleft()
        if one < other:
            red.append(one + n)
        else:
            blue.append(other + n)

    print("Red" if red else "Blue", len(red or blue))


main()
