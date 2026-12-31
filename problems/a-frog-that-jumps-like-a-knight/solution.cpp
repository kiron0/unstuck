#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long mod = 1000000007;
    const vector<pair<int, int>> jumps = {{1, 2}, {2, 1}, {2, -1}, {1, -2}, {-1, -2}, {-2, -1}, {-2, 1}, {-1, 2}};
    int n, k, r, c;
    cin >> n >> k >> r >> c;

    vector<vector<long long>> ways(n, vector<long long>(n));
    ways[r - 1][c - 1] = 1;
    while (k--) {
        vector<vector<long long>> next(n, vector<long long>(n));
        for (int row = 0; row < n; row++)
            for (int column = 0; column < n; column++)
                for (auto [down, right] : jumps) {
                    int toRow = row + down, toColumn = column + right;
                    if (toRow < 0 || toRow >= n || toColumn < 0 || toColumn >= n) continue;
                    next[toRow][toColumn] += ways[row][column];
                }
        for (auto &line : next)
            for (long long &count : line) count %= mod;
        ways = next;
    }

    long long total = 0;
    for (auto &line : ways)
        for (long long count : line) total += count;
    cout << total % mod << '\n';
}
