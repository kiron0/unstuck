import sys


def main():
    _, *numbers, directions = sys.stdin.read().split()
    left, right = [], []
    for boat, (amount, direction) in enumerate(zip(map(int, numbers), directions), 1):
        if direction == ">":
            right.append((boat, amount))
            continue
        while right and amount > 0:
            other, strength = right.pop()
            if strength > amount:
                right.append((other, strength - amount))
            amount -= strength
        if amount > 0:
            left.append((boat, amount))
    moving = left + right
    print("\n".join(f"{boat} {amount}" for boat, amount in moving) or 0)


main()
