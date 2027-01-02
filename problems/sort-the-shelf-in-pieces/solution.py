def main():
    input()
    blocks = []
    for height in map(int, input().split()):
        highest = height
        while blocks and blocks[-1] > height:
            highest = max(highest, blocks.pop())
        blocks.append(highest)
    print(len(blocks))


main()
