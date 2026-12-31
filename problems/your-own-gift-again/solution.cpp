#include <bits/stdc++.h>
using namespace std;

const long long mod = 1000000007;

long long power(long long base, long long exponent) {
    long long result = 1;
    for (; exponent; exponent >>= 1) {
        if (exponent & 1) result = result * base % mod;
        base = base * base % mod;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<int, int>> parties(q);
    int most = 2;
    for (auto &[n, k] : parties) {
        cin >> n >> k;
        most = max(most, n);
    }

    vector<long long> away(most + 1), factorial(most + 1), inverse(most + 1);
    away[0] = factorial[0] = factorial[1] = 1;
    for (int m = 2; m <= most; m++) {
        away[m] = (m - 1) * (away[m - 1] + away[m - 2]) % mod;
        factorial[m] = factorial[m - 1] * m % mod;
    }
    inverse[most] = power(factorial[most], mod - 2);
    for (int m = most; m > 0; m--) inverse[m - 1] = inverse[m] * m % mod;

    for (auto [n, k] : parties) {
        long long choices = factorial[n] * inverse[k] % mod * inverse[n - k] % mod;
        cout << choices * away[n - k] % mod << '\n';
    }
}
