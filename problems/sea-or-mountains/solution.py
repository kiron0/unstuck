from collections import deque


def main():
    wishes = input().strip()
    n = len(wishes)
    sea = deque(i for i in range(n) if wishes[i] == "S")
    mountains = deque(i for i in range(n) if wishes[i] == "M")
    while sea and mountains:
        one, other = sea.popleft(), mountains.popleft()
        if one < other:
            sea.append(one + n)
        else:
            mountains.append(other + n)
    print("sea" if sea else "mountains")


main()
