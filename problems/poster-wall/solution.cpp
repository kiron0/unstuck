#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<int>> wall(n + 2, vector<int>(m + 2));
    while (k--) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        wall[r1][c1]++;
        wall[r1][c2 + 1]--;
        wall[r2 + 1][c1]--;
        wall[r2 + 1][c2 + 1]++;
    }

    int most = 0, cells = 0;
    for (int row = 1; row <= n; row++) {
        for (int column = 1; column <= m; column++) {
            wall[row][column] += wall[row - 1][column] + wall[row][column - 1] - wall[row - 1][column - 1];
            if (wall[row][column] > most) most = wall[row][column], cells = 0;
            if (wall[row][column] == most) cells++;
        }
    }

    cout << most << ' ' << cells << '\n';
}
