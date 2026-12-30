#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> grid(n, vector<long long>(m));
    for (auto &row : grid) for (auto &place : row) cin >> place;
    pair<long long, int> best = {LLONG_MIN, 0};
    for (int top = 0; top < n; top++) {
        vector<long long> sums(m);
        for (int bottom = top; bottom < n; bottom++) {
            int height = bottom - top + 1;
            pair<long long, int> here = {0, 0};
            for (int i = 0; i < m; i++) {
                sums[i] += grid[bottom][i];
                if (here.first <= 0) here = {0, 0};
                here = {here.first + sums[i], here.second - height};
                best = max(best, here);
            }
        }
    }
    cout << best.first << ' ' << -best.second << '\n';
}
