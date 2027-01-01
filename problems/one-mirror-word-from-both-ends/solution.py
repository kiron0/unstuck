def mirror_start(text):
    joined = text + "#" + text[::-1]
    shared = [0] * len(joined)
    length = 0
    for i in range(1, len(joined)):
        while length and joined[i] != joined[length]:
            length = shared[length - 1]
        if joined[i] == joined[length]:
            length += 1
        shared[i] = length
    return text[:shared[-1]]


def main():
    word = input().strip()
    n = len(word)
    equal = 0
    while equal < n - 1 - equal and word[equal] == word[n - 1 - equal]:
        equal += 1

    middle = word[equal:n - equal]
    front = mirror_start(middle)
    back = mirror_start(middle[::-1])
    inner = min(front, back, key=lambda part: (-len(part), part))
    print(word[:equal] + inner + word[n - equal:])


main()
