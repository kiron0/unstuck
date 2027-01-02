def main():
    input()
    behind = [0] + list(map(int, input().split()))
    blue = set(map(int, input().split()))
    print(sum(behind[wagon] not in blue for wagon in blue))


main()
