#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    list<int> line;
    auto middle = line.end();
    while (n--) {
        string kind, place;
        cin >> kind >> place;
        const size_t size = line.size();
        if (kind == "join") {
            int person;
            cin >> person;
            if (size == 0) {
                line.push_back(person);
                middle = line.begin();
                continue;
            }
            if (place == "front") {
                line.push_front(person);
                if (size % 2 == 1) --middle;
            } else if (place == "back") {
                line.push_back(person);
                if (size % 2 == 0) ++middle;
            } else if (size % 2 == 1) {
                middle = line.insert(middle, person);
            } else {
                middle = line.insert(next(middle), person);
            }
            continue;
        }

        if (size == 0) {
            cout << -1 << '\n';
            continue;
        }
        auto gone = place == "front" ? line.begin() : place == "back" ? prev(line.end()) : middle;
        cout << *gone << '\n';
        auto after = middle;
        if (place == "front") {
            if (size % 2 == 0) ++after;
        } else if (place == "back") {
            if (size % 2 == 1 && size > 1) --after;
        } else {
            after = size % 2 == 0 ? next(middle) : size > 1 ? prev(middle) : line.end();
        }
        line.erase(gone);
        middle = line.empty() ? line.end() : after;
    }
}
