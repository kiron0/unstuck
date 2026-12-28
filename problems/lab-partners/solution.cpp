#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> argue(n, vector<int>(n));
    for (auto &row : argue)
        for (int &value : row) cin >> value;

    const int unreachable = INT_MAX;
    vector<int> best(1 << n, unreachable);
    best[0] = 0;
    for (int mask = 0; mask < (1 << n) - 1; mask++) {
        if (best[mask] == unreachable) continue;
        int first = 0;
        while (mask >> first & 1) first++;
        for (int other = first + 1; other < n; other++) {
            if (mask >> other & 1) continue;
            int next = mask | 1 << first | 1 << other;
            best[next] = min(best[next], best[mask] + argue[first][other]);
        }
    }

    cout << best.back() << '\n';
}
