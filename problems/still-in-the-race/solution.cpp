#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> wins(n), best(n);
    for (int& count : wins) cin >> count;
    vector<vector<int>> games(n, vector<int>(n));
    for (int team = 0; team < n; team++) {
        best[team] = wins[team];
        for (int& count : games[team]) {
            cin >> count;
            best[team] += count;
        }
    }

    vector<bool> out(n);
    vector<int> total(1 << n, 0);
    for (int group = 1; group < 1 << n; group++) {
        int last = 31 - __builtin_clz(group);
        int rest = group ^ 1 << last;
        total[group] = total[rest] + wins[last];
        for (int team = 0; team < last; team++) {
            if (rest >> team & 1) total[group] += games[last][team];
        }
        int size = __builtin_popcount(group);
        for (int team = 0; team < n; team++) {
            if (!(group >> team & 1) && total[group] > best[team] * size) out[team] = true;
        }
    }

    cout << count(out.begin(), out.end(), false) << '\n';
    for (int team = 0; team < n; team++) {
        if (!out[team]) cout << team + 1 << ' ';
    }
    cout << '\n';
}
