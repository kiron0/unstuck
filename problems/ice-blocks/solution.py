from heapq import heapify, heappop, heapreplace


def main():
    input()
    blocks = list(map(int, input().split()))
    heapify(blocks)

    minutes = 0
    while len(blocks) > 1:
        piece = heappop(blocks) + blocks[0]
        heapreplace(blocks, piece)
        minutes += piece

    print(minutes)


main()
