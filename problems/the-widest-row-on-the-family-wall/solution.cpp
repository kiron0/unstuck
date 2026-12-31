#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> below(n + 1);
    for (int i = 1; i <= n; i++) cin >> below[i].first >> below[i].second;
    vector<pair<int, long long>> row{{1, 0}};
    long long widest = 0;
    while (!row.empty()) {
        long long start = row[0].second;
        widest = max(widest, row.back().second - start + 1);
        vector<pair<int, long long>> next;
        for (const auto &[picture, spot] : row) {
            auto [left, right] = below[picture];
            if (left) next.push_back({left, 2 * (spot - start)});
            if (right) next.push_back({right, 2 * (spot - start) + 1});
        }
        row = next;
    }
    cout << widest << '\n';
}
