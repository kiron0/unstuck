def main():
    log = input().strip()

    obstacles = [-1]
    longest = parts = 0
    for step, letter in enumerate(log):
        place = obstacles[-1]
        if place < 0 or not letter.islower() or log[place] != letter.upper():
            obstacles.append(step)
            continue
        obstacles.pop()
        length = step - obstacles[-1]
        if length > longest:
            longest = length
            parts = 0
        if length == longest:
            parts += 1

    print(longest, parts)


main()
