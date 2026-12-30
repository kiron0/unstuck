#include <bits/stdc++.h>
using namespace std;

int main() {
    int h, w;
    cin >> h >> w;
    vector<string> map(h);
    for (string &row : map) cin >> row;
    vector<pair<int, int>> open;
    auto fill = [&](int row, int column) {
        int size = 0;
        auto visit = [&](int r, int c) {
            if (r < 0 || c < 0 || r >= h || c >= w || map[r][c] != '.') return;
            map[r][c] = '#';
            open.push_back({r, c});
            size++;
        };
        visit(row, column);
        while (!open.empty()) {
            pair<int, int> square = open.back();
            open.pop_back();
            visit(square.first - 1, square.second);
            visit(square.first + 1, square.second);
            visit(square.first, square.second - 1);
            visit(square.first, square.second + 1);
        }
        return size;
    };
    for (int row = 0; row < h; row++) {
        fill(row, 0);
        fill(row, w - 1);
    }
    for (int column = 0; column < w; column++) {
        fill(0, column);
        fill(h - 1, column);
    }
    int ponds = 0, largest = 0;
    for (int row = 0; row < h; row++) {
        for (int column = 0; column < w; column++) {
            int size = fill(row, column);
            if (size) ponds++;
            largest = max(largest, size);
        }
    }
    cout << ponds << ' ' << largest << '\n';
}
