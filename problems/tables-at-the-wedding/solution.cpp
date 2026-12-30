#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<long long>> pairs(n, vector<long long>(n));
    for (auto& row : pairs) {
        for (auto& pair : row) cin >> pair;
    }

    vector<long long> best(1 << n);
    for (int group = 1; group < 1 << n; group++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (group >> i & group >> j & 1) best[group] += pairs[i][j];
            }
        }
        for (int part = (group - 1) & group; part > (group ^ part); part = (part - 1) & group) {
            best[group] = max(best[group], best[part] + best[group ^ part]);
        }
    }
    cout << best.back() << '\n';
}
