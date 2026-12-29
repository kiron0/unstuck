#include <bits/stdc++.h>
using namespace std;

int main() {
    int rows, cols;
    cin >> rows >> cols;
    vector<string> maze(rows);
    for (string& row : maze) cin >> row;

    vector<int> steps(rows * cols * 64, -1);
    queue<array<int, 3>> waiting;
    auto visit = [&](int row, int col, int open, int step) {
        int& known = steps[(row * cols + col) * 64 + open];
        if (known >= 0) return;
        known = step;
        waiting.push({row, col, open});
    };
    for (int row = 0; row < rows; row++) {
        for (int col = 0; col < cols; col++) {
            if (maze[row][col] == 'S') visit(row, col, 0, 0);
        }
    }

    while (!waiting.empty()) {
        auto [row, col, open] = waiting.front();
        waiting.pop();
        int step = steps[(row * cols + col) * 64 + open];
        if (maze[row][col] == 'X') {
            cout << step << '\n';
            return 0;
        }
        for (auto [down, right] : {pair{1, 0}, {-1, 0}, {0, 1}, {0, -1}}) {
            int y = row + down, x = col + right;
            if (y < 0 || y >= rows || x < 0 || x >= cols || maze[y][x] == '#') continue;
            char sign = maze[y][x];
            if (sign >= 'A' && sign <= 'F' && !(open >> (sign - 'A') & 1)) continue;
            bool plate = sign >= 'a' && sign <= 'f';
            visit(y, x, plate ? open ^ (1 << (sign - 'a')) : open, step + 1);
        }
    }
    cout << -1 << '\n';
}
