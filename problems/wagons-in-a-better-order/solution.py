import sys


def main():
    n, k, train = sys.stdin.read().split()
    n, k = int(n), int(k)
    tree = [i & -i for i in range(n + 1)]
    places = [[i for i in range(n - 1, -1, -1) if train[i] == letter] for letter in sorted(set(train))]
    gone = bytearray(n)
    word = []
    while k and places:
        for list_ in places:
            place = i = list_[-1]
            cost = 0
            while i:
                cost += tree[i]
                i &= i - 1
            if cost <= k:
                break
        k -= cost
        gone[place] = 1
        word.append(train[place])
        i = place + 1
        while i <= n:
            tree[i] -= 1
            i += i & -i
        list_.pop()
        if not list_:
            places.remove(list_)
    word.extend(train[i] for i in range(n) if not gone[i])
    print("".join(word))


main()
