#include <bits/stdc++.h>
using namespace std;

int main() {
    int rows, cols;
    cin >> rows >> cols;
    vector<string> garden(rows);
    for (string& row : garden) cin >> row;

    vector<vector<int>> hours(rows, vector<int>(cols, -1));
    vector<pair<int, int>> queue;
    int soil = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (garden[r][c] != '#') soil++;
            if (garden[r][c] == 'M') {
                hours[r][c] = 0;
                queue.push_back({r, c});
            }
        }
    }

    const int down[] = {1, -1, 0, 0}, right[] = {0, 0, 1, -1};
    for (size_t i = 0; i < queue.size(); i++) {
        auto [r, c] = queue[i];
        for (int d = 0; d < 4; d++) {
            int y = r + down[d], x = c + right[d];
            if (y < 0 || y >= rows || x < 0 || x >= cols) continue;
            if (garden[y][x] == '#' || hours[y][x] >= 0) continue;
            hours[y][x] = hours[r][c] + 1;
            queue.push_back({y, x});
        }
    }

    if ((int)queue.size() < soil) {
        cout << -1 << '\n';
        return 0;
    }
    int last = hours[queue.back().first][queue.back().second], count = 0;
    for (auto [r, c] : queue) count += hours[r][c] == last;
    cout << last << ' ' << count << '\n';
}
