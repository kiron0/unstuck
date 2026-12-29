def main():
    melody = input().strip()
    k = int(input())

    following = [{}]
    length = [0]
    link = [-1]
    last = 0
    for note in melody:
        state = len(length)
        following.append({})
        length.append(length[last] + 1)
        link.append(0)
        at = last
        while at >= 0 and note not in following[at]:
            following[at][note] = state
            at = link[at]
        if at >= 0:
            found = following[at][note]
            if length[found] > length[at] + 1:
                copy = len(length)
                following.append(following[found].copy())
                length.append(length[at] + 1)
                link.append(link[found])
                link[found] = copy
                while at >= 0 and following[at].get(note) == found:
                    following[at][note] = copy
                    at = link[at]
                found = copy
            link[state] = found
        last = state

    print(sum(max(0, own - max(length[shorter], k - 1)) for own, shorter in zip(length[1:], link[1:])))


main()
