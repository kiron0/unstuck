#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int most = 1000000;
    vector<long long> free(most + 1);
    iota(free.begin(), free.end(), 0);
    for (int p = 2; p <= most; p++) {
        if (free[p] < p) continue;
        for (int i = p; i <= most; i += p) free[i] -= free[i] / p;
    }
    partial_sum(free.begin(), free.end(), free.begin());
    int q, n;
    cin >> q;
    while (q--) {
        cin >> n;
        cout << 2 * free[n] - 1 << '\n';
    }
}
