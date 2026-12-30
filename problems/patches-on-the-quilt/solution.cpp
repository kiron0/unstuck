#include <bits/stdc++.h>
using namespace std;

using Shape = vector<pair<int, int>>;

Shape nameOf(Shape cells) {
    Shape best;
    for (int form = 0; form < 8; form++) {
        for (auto& [y, x] : cells) {
            if (form != 4) swap(y, x);
            y = -y;
        }
        int left = INT_MAX;
        for (auto [y, x] : cells) left = min(left, x);
        Shape moved = cells;
        sort(moved.begin(), moved.end());
        int top = moved[0].first;
        for (auto& [y, x] : moved) y -= top, x -= left;
        if (best.empty() || moved < best) best = move(moved);
    }
    return best;
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> rows(r);
    for (string& row : rows) cin >> row;
    map<Shape, int> counts;
    int most = 0;
    for (int row = 0; row < r; row++) {
        for (int column = 0; column < c; column++) {
            if (rows[row][column] != '#') continue;
            Shape cells = {{row, column}};
            rows[row][column] = '.';
            for (size_t i = 0; i < cells.size(); i++) {
                auto [y, x] = cells[i];
                for (auto [down, right] : {pair{1, 0}, pair{-1, 0}, pair{0, 1}, pair{0, -1}}) {
                    int a = y + down, b = x + right;
                    if (a < 0 || b < 0 || a == r || b == c || rows[a][b] != '#') continue;
                    rows[a][b] = '.';
                    cells.push_back({a, b});
                }
            }
            most = max(most, ++counts[nameOf(cells)]);
        }
    }
    cout << counts.size() << ' ' << most << '\n';
}
