def main():
    keys = input().strip()
    letters, before, after = [""], [0], [0]
    cursor = 0
    for key in keys:
        if key == "<":
            if cursor:
                cursor = before[cursor]
        elif key == ">":
            if after[cursor]:
                cursor = after[cursor]
        elif key == "[":
            cursor = 0
        elif key == "]":
            cursor = before[0]
        elif key == "-":
            if cursor:
                left, right = before[cursor], after[cursor]
                after[left], before[right] = right, left
                cursor = left
        else:
            letter, right = len(letters), after[cursor]
            letters.append(key)
            before.append(cursor)
            after.append(right)
            after[cursor] = before[right] = letter
            cursor = letter

    letters[cursor] += "|"
    text = [letters[0]]
    i = after[0]
    while i:
        text.append(letters[i])
        i = after[i]
    print("".join(text))


main()
