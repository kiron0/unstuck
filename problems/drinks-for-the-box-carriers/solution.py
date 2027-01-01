from collections import deque


def main():
    n, m, drinks, extra = map(int, input().split())
    boxes = sorted(map(int, input().split()))
    helpers = sorted(map(int, input().split()), reverse=True)

    def possible(count):
        able = deque()
        following = 0
        left = drinks
        for weight in reversed(boxes[:count]):
            while following < count and helpers[following] + extra >= weight:
                able.append(helpers[following])
                following += 1
            if not able:
                return False
            if able[0] >= weight:
                able.popleft()
            elif left:
                left -= 1
                able.pop()
            else:
                return False
        return True

    low, high = 0, min(n, m)
    while low < high:
        middle = (low + high + 1) // 2
        if possible(middle):
            low = middle
        else:
            high = middle - 1
    print(low)


main()
