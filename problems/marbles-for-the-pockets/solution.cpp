#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n, k;
    cin >> n >> k;
    vector<long long> ways(k + 1), totals(k + 2);
    ways[0] = 1;
    while (n--) {
        int limit;
        cin >> limit;
        for (int used = 0; used <= k; used++) totals[used + 1] = (totals[used] + ways[used]) % mod;
        for (int used = 0; used <= k; used++)
            ways[used] = (totals[used + 1] - totals[max(0, used - limit)] + mod) % mod;
    }
    cout << ways[k] << '\n';
}
