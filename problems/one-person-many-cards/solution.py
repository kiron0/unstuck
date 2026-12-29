import sys
from collections import Counter


def main():
    _, *lines = sys.stdin.read().strip().split("\n")
    above = {}

    def find(contact):
        while above[contact] != contact:
            above[contact] = above[above[contact]]
            contact = above[contact]
        return contact

    for line in lines:
        contacts = line.split()
        for contact in contacts:
            above.setdefault(contact, contact)
        leader = find(contacts[0])
        for contact in contacts[1:]:
            above[find(contact)] = leader

    people = Counter(find(contact) for contact in above)
    print(len(people), max(people.values()))


main()
