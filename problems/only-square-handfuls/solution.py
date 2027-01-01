def main():
    input()
    piles = list(map(int, input().split()))
    largest = max(piles)
    squares = []
    while len(squares) ** 2 <= largest:
        squares.append((len(squares) + 1) ** 2)
    moves = [0] * (largest + 1)
    for pile in range(largest + 1):
        if moves[pile]:
            continue
        room = largest - pile
        for square in squares:
            if square > room:
                break
            moves[pile + square] = square
    print(*[moves[pile] for pile in piles])


main()
