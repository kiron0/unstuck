def main():
    flags = input().strip()
    n = len(flags)
    paint = flags[::2].count("b") + flags[1::2].count("r")
    best = min(paint, n - paint)
    if n % 2 == 1:
        for i, flag in enumerate(flags):
            paint += 1 if flag == "rb"[i % 2] else -1
            best = min(best, paint, n - paint)
    print(best)


main()
