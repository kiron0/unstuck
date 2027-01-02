def main():
    n = int(input())
    names = [input().strip() for _ in range(n)]
    inside = [[j for j in range(n) if i != j and names[j] in names[i]] for i in range(n)]
    partner = [-1] * n

    def find_partner(name, visited):
        for other in inside[name]:
            if other not in visited:
                visited.add(other)
                if partner[other] == -1 or find_partner(partner[other], visited):
                    partner[other] = name
                    return True
        return False

    print(n - sum(find_partner(i, set()) for i in range(n)))


main()
