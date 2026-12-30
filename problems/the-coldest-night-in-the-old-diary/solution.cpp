#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<vector<pair<int, int>>> table(1, vector<pair<int, int>>(n));
    for (int i = 0; i < n; i++) {
        cin >> table[0][i].first;
        table[0][i].second = i + 1;
    }
    for (int length = 1; length * 2 <= n; length *= 2) {
        const auto &last = table.back();
        vector<pair<int, int>> next(n - length * 2 + 1);
        for (size_t i = 0; i < next.size(); i++) next[i] = min(last[i], last[i + length]);
        table.push_back(move(next));
    }
    while (q--) {
        int first, last;
        cin >> first >> last;
        int level = 31 - __builtin_clz(last - first + 1);
        auto [cold, night] = min(table[level][first - 1], table[level][last - (1 << level)]);
        cout << night << ' ' << cold << '\n';
    }
}
