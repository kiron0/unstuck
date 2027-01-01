#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long cost;
    cin >> n >> m >> cost;
    vector<long long> best(m);
    while (n--) {
        for (int j = 1; j < m; j++) best[j] = max(best[j], best[j - 1] - cost);
        for (int j = m - 2; j >= 0; j--) best[j] = max(best[j], best[j + 1] - cost);
        for (long long &value : best) {
            long long worth;
            cin >> worth;
            value += worth;
        }
    }
    cout << *max_element(best.begin(), best.end()) << '\n';
}
