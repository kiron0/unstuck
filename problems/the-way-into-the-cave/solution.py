def main():
    way = []
    for step in input().split("/"):
        if step in ("", "."):
            continue
        if step != "..":
            way.append(step)
        elif way:
            way.pop()
    print("/" + "/".join(way))


main()
