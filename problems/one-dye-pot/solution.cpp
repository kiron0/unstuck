#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> clean(n, vector<int>(n));
    for (auto& row : clean) {
        for (int& minutes : row) cin >> minutes;
    }

    const int never = 1e9;
    vector<vector<int>> cost(1 << n, vector<int>(n, never));
    for (int first = 0; first < n; first++) cost[1 << first][first] = 0;

    for (int set = 1; set < 1 << n; set++) {
        for (int last = 0; last < n; last++) {
            if (cost[set][last] == never) continue;
            for (int next = 0; next < n; next++) {
                if (set >> next & 1) continue;
                int& best = cost[set | 1 << next][next];
                best = min(best, cost[set][last] + clean[last][next]);
            }
        }
    }

    cout << *min_element(cost.back().begin(), cost.back().end()) << '\n';
}
