#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> doors(m);
    vector<vector<pair<int, int>>> links(n + 1);
    for (auto &[a, b, flip] : doors) {
        cin >> a >> b >> flip;
        links[a].push_back({b, flip});
        links[b].push_back({a, flip});
    }

    vector<int> notes(n + 1, -1), rooms = {1};
    notes[1] = 0;
    for (size_t i = 0; i < rooms.size(); i++) {
        int room = rooms[i];
        for (auto [next, flip] : links[room]) {
            if (notes[next] >= 0) continue;
            notes[next] = notes[room] ^ flip;
            rooms.push_back(next);
        }
    }

    array<int, 30> basis{};
    for (auto [a, b, flip] : doors) {
        int ring = notes[a] ^ notes[b] ^ flip;
        for (int digit = 29; digit >= 0 && ring; digit--) {
            if (!(ring >> digit & 1)) continue;
            if (!basis[digit]) {
                basis[digit] = ring;
                break;
            }
            ring ^= basis[digit];
        }
    }

    int display = notes[n];
    for (int digit = 29; digit >= 0; digit--) display = min(display, display ^ basis[digit]);
    cout << display << '\n';
}
