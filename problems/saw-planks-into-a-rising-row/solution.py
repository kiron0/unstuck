def main():
    input()
    planks = list(map(int, input().split()))
    limit = planks[-1]
    cuts = 0
    for plank in reversed(planks):
        pieces = (plank + limit - 1) // limit
        cuts += pieces - 1
        limit = plank // pieces
    print(cuts)


main()
