#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> sides(n);
    for (int i = 1; i < n; i++) cin >> sides[i];
    vector<long long> inverse(n + 1, 1), sums(n + 2);
    for (int i = 2; i <= n; i++) inverse[i] = (MOD - MOD / i) * inverse[MOD % i] % MOD;
    long long throws = 0;
    for (int i = n - 1; i > 0; i--) {
        long long later = sums[i + 1] - sums[i + sides[i] + 1] + MOD;
        throws = (sides[i] + 1 + later) % MOD * inverse[sides[i]] % MOD;
        sums[i] = (sums[i + 1] + throws) % MOD;
    }
    cout << throws << '\n';
}
