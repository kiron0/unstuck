def main():
    film = input().strip()
    stretches = sorted((film.find(actor), film.rfind(actor)) for actor in set(film))
    reels = []
    start, end = stretches[0]
    for first, last in stretches:
        if first > end:
            reels.append(end - start + 1)
            start = first
        end = max(end, last)
    reels.append(end - start + 1)
    print(*reels)


main()
