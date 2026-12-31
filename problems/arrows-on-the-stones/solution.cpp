#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<vector<int>> jumps(18, vector<int>(n + 1));
    vector<int> coming(n + 1), peeled;
    for (int stone = 1; stone <= n; stone++) {
        cin >> jumps[0][stone];
        coming[jumps[0][stone]]++;
    }
    const vector<int> next = jumps[0];

    for (int stone = 1; stone <= n; stone++)
        if (!coming[stone]) peeled.push_back(stone);
    for (size_t i = 0; i < peeled.size(); i++) {
        int stone = next[peeled[i]];
        if (--coming[stone] == 0) peeled.push_back(stone);
    }

    vector<int> ring(n + 1), place(n + 1), entry(n + 1), depth(n + 1), rings = {0};
    for (int start = 1; start <= n; start++) {
        if (!coming[start] || ring[start]) continue;
        int length = 0;
        for (int stone = start; !ring[stone]; stone = next[stone]) {
            ring[stone] = (int)rings.size();
            place[stone] = length++;
            entry[stone] = stone;
        }
        rings.push_back(length);
    }
    for (size_t i = peeled.size(); i-- > 0;) {
        int stone = peeled[i];
        ring[stone] = ring[next[stone]];
        entry[stone] = entry[next[stone]];
        depth[stone] = depth[next[stone]] + 1;
    }
    for (size_t row = 1; row < jumps.size(); row++)
        for (int stone = 1; stone <= n; stone++) jumps[row][stone] = jumps[row - 1][jumps[row - 1][stone]];

    while (q--) {
        int a, b;
        cin >> a >> b;
        int answer = -1;
        if (ring[a] == ring[b] && depth[b] == 0) {
            int length = rings[ring[b]];
            answer = depth[a] + (place[b] - place[entry[a]] + length) % length;
        } else if (ring[a] == ring[b] && depth[a] >= depth[b]) {
            int steps = depth[a] - depth[b];
            for (size_t row = 0; row < jumps.size(); row++)
                if (steps >> row & 1) a = jumps[row][a];
            if (a == b) answer = steps;
        }
        cout << answer << '\n';
    }
}
