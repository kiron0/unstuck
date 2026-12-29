from collections import Counter, deque


def main():
    input()
    calls = Counter()
    line = deque()
    answers = []
    for caller in map(int, input().split()):
        calls[caller] += 1
        if calls[caller] == 1:
            line.append(caller)
        while line and calls[line[0]] > 1:
            line.popleft()
        answers.append(line[0] if line else 0)

    print("\n".join(map(str, answers)))


main()
