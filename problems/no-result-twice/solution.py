import sys


def main():
    sys.setrecursionlimit(10000)
    n = int(input())
    results = []
    for _ in range(n):
        a, b = map(int, input().split())
        results.append({a + b, a - b, a * b})
    owner = {}

    def find_result(card, asked):
        for result in results[card]:
            if result not in owner:
                owner[result] = card
                return True
        for result in results[card]:
            if result not in asked:
                asked.add(result)
                if find_result(owner[result], asked):
                    owner[result] = card
                    return True
        return False

    print(sum(find_result(card, set()) for card in range(n)))


main()
