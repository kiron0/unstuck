import sys


def main():
    size, beans = sys.stdin.read().split()
    k = int(size)
    groups = [["", 0]]
    for bean in beans:
        if groups[-1][0] == bean:
            groups[-1][1] += 1
        else:
            groups.append([bean, 1])
        if groups[-1][1] == k:
            groups.pop()
    print("".join(bean * count for bean, count in groups) or "-")


main()
