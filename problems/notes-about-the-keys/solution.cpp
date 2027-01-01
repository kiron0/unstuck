#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> same(n + 1);
    vector<pair<int, int>> different;
    while (m--) {
        int kind, a, b;
        cin >> kind >> a >> b;
        if (kind == 1) {
            same[a].push_back(b);
            same[b].push_back(a);
        } else {
            different.push_back({a, b});
        }
    }

    vector<int> group(n + 1);
    for (int start = 1; start <= n; start++) {
        if (group[start]) continue;
        group[start] = start;
        vector<int> open{start};
        while (!open.empty()) {
            int key = open.back();
            open.pop_back();
            for (int other : same[key]) {
                if (group[other]) continue;
                group[other] = start;
                open.push_back(other);
            }
        }
    }

    int wrong = 0;
    for (auto [a, b] : different) wrong += group[a] == group[b];
    cout << wrong << '\n';
}
