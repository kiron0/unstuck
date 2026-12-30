import sys


def main():
    (n,), wins, *games = [list(map(int, line.split())) for line in sys.stdin.read().strip().split("\n")]

    def can_win(team):
        best = wins[team] + sum(games[team])
        if max(wins) > best:
            return False
        others = [other for other in range(n) if other != team]
        room = {other: best - wins[other] for other in others}
        won = {}

        def make_room(other, seen):
            if room[other]:
                room[other] -= 1
                return True
            seen.add(other)
            for rival in others:
                if rival not in seen and won.get((other, rival)) and make_room(rival, seen):
                    won[other, rival] -= 1
                    won[rival, other] = won.get((rival, other), 0) + 1
                    return True
            return False

        for i, one in enumerate(others):
            for other in others[:i]:
                left = games[one][other]
                for winner, loser in ((one, other), (other, one)):
                    direct = min(left, room[winner])
                    room[winner] -= direct
                    won[winner, loser] = won.get((winner, loser), 0) + direct
                    left -= direct
                while left:
                    if make_room(one, set()):
                        won[one, other] += 1
                    elif make_room(other, set()):
                        won[other, one] += 1
                    else:
                        return False
                    left -= 1
        return True

    teams = [team + 1 for team in range(n) if can_win(team)]
    print(len(teams))
    print(*teams)


main()
