#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    int n, k, d;
    cin >> n >> k >> d;

    auto count = [&](int most) {
        vector<long long> plans(n + 1);
        plans[0] = 1;
        for (int lengths = 1; lengths <= n; lengths++) {
            for (int last = 1; last <= min(most, lengths); last++) plans[lengths] += plans[lengths - last];
            plans[lengths] %= MOD;
        }
        return plans[n];
    };

    cout << (count(k) - count(d - 1) + MOD) % MOD << '\n';
}
