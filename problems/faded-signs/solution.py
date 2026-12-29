import sys


def main():
    digits, goal = sys.stdin.read().split()
    goal = int(goal)
    length = len(digits)

    def walk(start, value, last):
        if start == length:
            return value == goal
        ways = 0
        longest = start + 1 if digits[start] == "0" else length
        for end in range(start + 1, longest + 1):
            number = int(digits[start:end])
            if start == 0:
                ways += walk(end, number, number)
            else:
                ways += walk(end, value + number, number)
                ways += walk(end, value - number, -number)
                ways += walk(end, value - last + last * number, last * number)
        return ways

    print(int(walk(0, 0, 0)))


main()
