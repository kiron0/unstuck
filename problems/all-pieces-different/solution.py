def main():
    word = input().strip()
    used = set()
    best = 0

    def cut(start):
        nonlocal best
        if len(used) + len(word) - start <= best:
            return
        if start == len(word):
            best = len(used)
        for end in range(start + 1, len(word) + 1):
            piece = word[start:end]
            if piece in used:
                continue
            used.add(piece)
            cut(end)
            used.remove(piece)

    cut(0)
    print(best)


main()
