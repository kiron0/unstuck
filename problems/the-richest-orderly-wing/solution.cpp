#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> value(n + 1);
    vector<int> left(n + 1), right(n + 1);
    for (int i = 1; i <= n; i++) cin >> value[i] >> left[i] >> right[i];

    vector<int> row, from(n + 1), path;
    vector<pair<int, int>> steps{{1, 0}};
    vector<int> to(n + 1);
    while (!steps.empty()) {
        auto [room, stage] = steps.back();
        steps.pop_back();
        if (room == 0) continue;
        if (stage == 0) {
            from[room] = static_cast<int>(row.size());
            steps.push_back({room, 1});
            steps.push_back({left[room], 0});
        } else if (stage == 1) {
            row.push_back(room);
            steps.push_back({room, 2});
            steps.push_back({right[room], 0});
        } else {
            to[room] = static_cast<int>(row.size());
        }
    }

    vector<long long> sums(n + 1);
    vector<int> falls(n + 1);
    for (int i = 0; i < n; i++) {
        sums[i + 1] = sums[i] + value[row[i]];
        falls[i + 1] = falls[i] + (i > 0 && value[row[i - 1]] >= value[row[i]]);
    }
    long long best = LLONG_MIN;
    for (int room = 1; room <= n; room++) {
        if (falls[to[room]] == falls[from[room] + 1]) best = max(best, sums[to[room]] - sums[from[room]]);
    }
    cout << best << '\n';
}
