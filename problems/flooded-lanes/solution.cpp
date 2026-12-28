#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows, cols;
    cin >> rows >> cols;
    vector<string> grid(rows);
    for (auto &row : grid) cin >> row;

    const int dr[] = {1, -1, 0, 0};
    const int dc[] = {0, 0, 1, -1};
    vector<char> done(rows * cols);
    vector<int> current = {0};
    for (int pumps = 0;; pumps++) {
        vector<int> later;
        while (!current.empty()) {
            int block = current.back();
            current.pop_back();
            if (done[block]) continue;
            done[block] = true;
            if (block == rows * cols - 1) {
                cout << pumps << '\n';
                return 0;
            }
            for (int d = 0; d < 4; d++) {
                int r = block / cols + dr[d];
                int c = block % cols + dc[d];
                if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
                (grid[r][c] == '~' ? later : current).push_back(r * cols + c);
            }
        }
        current = move(later);
    }
}
