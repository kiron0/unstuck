def main():
    n, done = map(int, input().split())
    behind = [0] + list(map(int, input().split()))
    size = 2
    while behind[done]:
        count = 0
        end = done
        while count < size and behind[end]:
            end = behind[end]
            count += 1
        size += 1
        if count % 2:
            done = end
            continue
        start = behind[done]
        rest = behind[end]
        front = rest
        person = start
        while person != rest:
            following = behind[person]
            behind[person] = front
            front = person
            person = following
        behind[done] = front
        done = start
    print(*behind[1:])


main()
