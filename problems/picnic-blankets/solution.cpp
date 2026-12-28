#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<int>> side(n + 1, vector<int>(m + 1));
    long long blankets = 0;
    for (int i = 1; i <= n; i++) {
        string row;
        cin >> row;
        for (int j = 1; j <= m; j++) {
            if (row[j - 1] == '#') continue;
            side[i][j] = 1 + min({side[i - 1][j], side[i][j - 1], side[i - 1][j - 1]});
            blankets += max(0, side[i][j] - k + 1);
        }
    }

    cout << blankets << '\n';
}
