def ones(bits):
    while bits:
        low = bits & -bits
        yield low.bit_length() - 1
        bits ^= low


def main():
    n, m = map(int, input().split())
    needs = list(map(int, input().split()))
    can_come = [0] * n
    for helper in range(m):
        for day in list(map(int, input().split()))[1:]:
            can_come[day - 1] |= 1 << helper
    team = [0] * n
    days_of = [0] * m
    load = [0] * m

    def fill_place(limit):
        waiting = [day for day in range(n) if needs[day] > 0]
        asked_days = sum(1 << day for day in waiting)
        asked = 0
        before_day = {}
        came = {}
        for day in waiting:
            fresh = can_come[day] & ~team[day] & ~asked
            asked |= fresh
            for helper in ones(fresh):
                came[helper] = day
                if load[helper] < limit:
                    load[helper] += 1
                    while True:
                        day = came[helper]
                        team[day] |= 1 << helper
                        days_of[helper] |= 1 << day
                        if day not in before_day:
                            needs[day] -= 1
                            return True
                        helper = before_day[day]
                        team[day] ^= 1 << helper
                        days_of[helper] ^= 1 << day
                others = days_of[helper] & ~asked_days
                asked_days |= others
                for other in ones(others):
                    before_day[other] = helper
                    waiting.append(other)
        return False

    places = sum(needs)
    for limit in range(1, n + 1):
        while places and fill_place(limit):
            places -= 1
        if places == 0:
            print(limit)
            return
    print(-1)


main()
