MOD = (1 << 61) - 1
BASE = 131


def main():
    song = input().strip()
    n = len(song)
    value = [0]
    power = [1]
    for note in song:
        value.append((value[-1] * BASE + ord(note) - 96) % MOD)
        power.append(power[-1] * BASE % MOD)

    def first_start(length):
        known = {}
        start = 0
        shift = power[length]
        for i, (before, after) in enumerate(zip(value, value[length:]), 1):
            place = known.setdefault((after - before * shift) % MOD, i)
            if place != i and (start == 0 or place < start):
                start = place
        return start

    works, fails = 0, n
    while fails - works > 1:
        middle = (works + fails) // 2
        if first_start(middle):
            works = middle
        else:
            fails = middle

    print(works, first_start(works) if works else 0)


main()
