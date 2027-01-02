import sys


def main():
    lines = sys.stdin.read().split()
    word = lines[1]
    kinds = "abcdef"
    masks = [sum(1 << kinds.index(letter) for letter in hook) for hook in lines[2:]]
    left = [word.count(letter) for letter in kinds]
    amounts = [masks.count(mask) for mask in range(64)]
    spare = []
    for group in range(64):
        hooks = sum(amounts[mask] for mask in range(64) if mask & group)
        letters = sum(left[kind] for kind in range(6) if group >> kind & 1)
        spare.append(hooks - letters)
    if min(spare) < 0:
        print("impossible")
        return

    options = []
    for mask in range(64):
        options.append([
            (kind, [group for group in range(64) if group & mask and not group >> kind & 1])
            for kind in range(6)
            if mask >> kind & 1
        ])
    result = []
    for mask in masks:
        for kind, losers in options[mask]:
            if left[kind] and all(spare[group] for group in losers):
                left[kind] -= 1
                for group in losers:
                    spare[group] -= 1
                result.append(kinds[kind])
                break
    print("".join(result))


main()
