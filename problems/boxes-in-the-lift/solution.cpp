#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, limit;
    cin >> n >> limit;
    vector<int> weights(n);
    for (int& weight : weights) cin >> weight;

    vector<pair<int, int>> best(1 << n, {n + 1, 0});
    best[0] = {1, 0};
    for (int set = 1; set < 1 << n; set++) {
        for (int box = 0; box < n; box++) {
            if (!(set >> box & 1)) continue;
            auto [rides, last] = best[set ^ (1 << box)];
            if (weights[box] <= limit - last) last += weights[box];
            else rides++, last = weights[box];
            best[set] = min(best[set], {rides, last});
        }
    }
    cout << best.back().first << ' ' << best.back().second << '\n';
}
