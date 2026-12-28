def main():
    input()
    seen = set()
    ending = set()
    for jar in map(int, input().split()):
        ending = {mix | jar for mix in ending}
        ending.add(jar)
        seen |= ending

    print(len(seen))


main()
