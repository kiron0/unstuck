#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long limit;
    cin >> n >> m >> limit;
    vector<array<long long, 3>> paths(m);
    vector<vector<pair<int, long long>>> near(n + 1);
    for (auto &[a, b, count] : paths) {
        cin >> a >> b >> count;
        near[a].push_back({static_cast<int>(b), count + 1});
        near[b].push_back({static_cast<int>(a), count + 1});
    }

    vector<long long> left(n + 1, -1);
    priority_queue<pair<long long, int>> open;
    open.push({limit, 1});
    long long reached = 0;
    while (!open.empty()) {
        auto [rest, hut] = open.top();
        open.pop();
        if (left[hut] >= 0) continue;
        left[hut] = rest;
        reached++;
        for (auto [other, length] : near[hut]) {
            if (left[other] < 0 && rest >= length) open.push({rest - length, other});
        }
    }
    for (auto [a, b, count] : paths) reached += min(count, max(left[a], 0LL) + max(left[b], 0LL));
    cout << reached << '\n';
}
