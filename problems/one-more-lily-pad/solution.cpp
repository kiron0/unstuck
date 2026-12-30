#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows, columns;
    cin >> rows >> columns;
    vector<string> pond(rows + 2, string(columns + 2, '.'));
    for (int r = 1; r <= rows; r++) {
        string line;
        cin >> line;
        pond[r] = '.' + line + '.';
    }

    const int steps[4][2] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
    vector<vector<int>> field(rows + 2, vector<int>(columns + 2, 0));
    vector<int> sizes(1, 0);
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= columns; c++) {
            if (pond[r][c] == '.' || field[r][c]) continue;
            int name = sizes.size();
            vector<pair<int, int>> open{{r, c}};
            field[r][c] = name;
            for (size_t i = 0; i < open.size(); i++) {
                for (const auto &[down, right] : steps) {
                    int nr = open[i].first + down, nc = open[i].second + right;
                    if (pond[nr][nc] == '.' || field[nr][nc]) continue;
                    field[nr][nc] = name;
                    open.push_back({nr, nc});
                }
            }
            sizes.push_back(open.size());
        }
    }

    int best = 0, places = 0;
    for (int r = 1; r <= rows; r++) {
        for (int c = 1; c <= columns; c++) {
            if (pond[r][c] == 'o') continue;
            set<int> near;
            for (const auto &[down, right] : steps) near.insert(field[r + down][c + right]);
            int total = 1;
            for (int name : near) total += sizes[name];
            if (total > best) best = total, places = 0;
            if (total == best) places++;
        }
    }
    if (!places) best = rows * columns;
    cout << best << ' ' << places << '\n';
}
