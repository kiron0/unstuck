#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> lanes(m);
    vector<vector<int>> into(n + 1);
    for (auto &[a, b, points] : lanes) {
        cin >> a >> b >> points;
        into[b].push_back(a);
    }

    vector<bool> leads(n + 1);
    leads[n] = true;
    vector<int> exits = {n};
    for (size_t i = 0; i < exits.size(); i++) {
        for (int earlier : into[exits[i]]) {
            if (leads[earlier]) continue;
            leads[earlier] = true;
            exits.push_back(earlier);
        }
    }

    const long long NONE = LLONG_MIN;
    vector<long long> score(n + 1, NONE);
    score[1] = 0;
    bool improved = false;
    for (int round = 1; round <= n; round++) {
        improved = false;
        for (auto [a, b, points] : lanes) {
            if (!leads[b] || score[a] == NONE || score[a] + points <= score[b]) continue;
            score[b] = score[a] + points;
            improved = true;
        }
    }

    if (improved) cout << "endless\n";
    else cout << score[n] << '\n';
}
