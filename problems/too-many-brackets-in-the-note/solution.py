def main():
    text = input()
    extra_open = extra_closed = 0
    for letter in text:
        if letter == "(":
            extra_open += 1
        elif letter == ")":
            if extra_open:
                extra_open -= 1
            else:
                extra_closed += 1
    states = {("", 0, extra_open, extra_closed)}
    for letter in text:
        following = set()
        for kept, is_open, open_to_go, closed_to_go in states:
            if letter == "(":
                following.add((kept + letter, is_open + 1, open_to_go, closed_to_go))
                if open_to_go:
                    following.add((kept, is_open, open_to_go - 1, closed_to_go))
            elif letter == ")":
                if is_open:
                    following.add((kept + letter, is_open - 1, open_to_go, closed_to_go))
                if closed_to_go:
                    following.add((kept, is_open, open_to_go, closed_to_go - 1))
            else:
                following.add((kept + letter, is_open, open_to_go, closed_to_go))
        states = following
    results = sorted(state[0] for state in states if state[1:] == (0, 0, 0))
    print(len(results))
    print("\n".join(results))


main()
