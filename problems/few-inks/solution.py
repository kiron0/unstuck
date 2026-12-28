def main():
    n, k = map(int, input().split())
    houses = list(map(int, input().split()))

    count = {}
    left = 0
    photos = 0
    for right, colour in enumerate(houses):
        count[colour] = count.get(colour, 0) + 1
        while len(count) > k:
            old = houses[left]
            left += 1
            count[old] -= 1
            if count[old] == 0:
                del count[old]
        photos += right - left + 1

    print(photos)


main()
