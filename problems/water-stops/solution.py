def main():
    l, n = map(int, input().split())
    places = list(map(int, input().split())) + [0, l]
    order = sorted(range(n + 2), key=places.__getitem__)

    previous = [0] * (n + 2)
    following = [0] * (n + 2)
    longest = count = 0
    for left, right in zip(order, order[1:]):
        following[left] = right
        previous[right] = left
        stretch = places[right] - places[left]
        if stretch > longest:
            longest, count = stretch, 1
        elif stretch == longest:
            count += 1

    answers = []
    for stop in range(n - 1, -1, -1):
        answers.append(f"{longest} {count}")
        left, right = previous[stop], following[stop]
        following[left] = right
        previous[right] = left
        stretch = places[right] - places[left]
        if stretch > longest:
            longest, count = stretch, 1
        elif stretch == longest:
            count += 1

    print("\n".join(reversed(answers)))


main()
