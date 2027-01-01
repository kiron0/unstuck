def main():
    n = int(input())
    a = input().strip()
    b = input().strip()

    def core(strip):
        start = n // 2
        while start > 0 and strip[start - 1] == strip[n - start]:
            start -= 1
        return start

    def mirrors(front, back):
        same = 0
        while same < n and front[same] == back[n - 1 - same]:
            same += 1
        from_left = min(same, n // 2) - max(1, core(back)) + 1
        from_right = min(same, (n + 1) // 2 - 1) - max(1, core(front)) + 1
        return max(0, from_left) + max(0, from_right)

    print(mirrors(a, b) + mirrors(b, a))


main()
