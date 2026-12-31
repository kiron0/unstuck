#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> heights(n, vector<int>(m));
    for (auto &row : heights) {
        for (int &height : row) cin >> height;
    }
    vector<vector<int>> marks(n, vector<int>(m));
    for (int sea = 1; sea <= 2; sea++) {
        queue<pair<int, int>> waiting;
        for (int row = 0; row < n; row++) {
            for (int column = 0; column < m; column++) {
                bool coast = sea == 1 ? row == 0 || column == 0 : row == n - 1 || column == m - 1;
                if (!coast) continue;
                marks[row][column] |= sea;
                waiting.push({row, column});
            }
        }
        while (!waiting.empty()) {
            auto [row, column] = waiting.front();
            waiting.pop();
            for (int side = 0; side < 4; side++) {
                int r = row + (side == 0) - (side == 1);
                int c = column + (side == 2) - (side == 3);
                if (r < 0 || c < 0 || r >= n || c >= m) continue;
                if ((marks[r][c] & sea) || heights[r][c] < heights[row][column]) continue;
                marks[r][c] |= sea;
                waiting.push({r, c});
            }
        }
    }
    int count = 0, lowest = INT_MAX;
    for (int row = 0; row < n; row++) {
        for (int column = 0; column < m; column++) {
            if (marks[row][column] != 3) continue;
            count++;
            lowest = min(lowest, heights[row][column]);
        }
    }
    cout << count << ' ' << lowest << '\n';
}
