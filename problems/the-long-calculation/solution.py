import re


def main():
    wheels = 1000003
    waiting = []
    total, part = 0, 1
    for item in re.findall(r"\d+|\D", input().strip()):
        if item == "+":
            total, part = (total + part) % wheels, 1
        elif item == "-":
            total, part = (total + part) % wheels, -1
        elif item == "(":
            waiting.append((total, part))
            total, part = 0, 1
        elif item == ")":
            value = total + part
            total, part = waiting.pop()
            part = part * value % wheels
        elif item != "*":
            part = part * int(item) % wheels
    print((total + part) % wheels)


main()
