#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, k;
    cin >> h >> w >> k;
    vector<string> maze(h);
    for (string &line : maze) cin >> line;

    const int down[] = {0, 1, 0, -1}, across[] = {1, 0, -1, 0};
    vector<vector<int>> most(h, vector<int>(w, -1));
    most[0][0] = k;
    vector<array<int, 3>> wave = {{0, 0, k}};
    for (int steps = 0; !wave.empty(); steps++) {
        vector<array<int, 3>> next;
        for (auto [row, column, left] : wave) {
            if (row == h - 1 && column == w - 1) {
                cout << steps << '\n';
                return 0;
            }
            for (int way = 0; way < 4; way++) {
                int r = row + down[way], c = column + across[way];
                if (r < 0 || r >= h || c < 0 || c >= w) continue;
                int cuts = left - (maze[r][c] == '#');
                if (cuts < 0 || most[r][c] >= cuts) continue;
                most[r][c] = cuts;
                next.push_back({r, c, cuts});
            }
        }
        wave = next;
    }
    cout << -1 << '\n';
}
