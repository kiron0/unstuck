#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;

    vector<int> primes;
    for (int number = 2; number <= 120; number++)
        if (none_of(primes.begin(), primes.end(), [&](int prime) { return number % prime == 0; }))
            primes.push_back(number);

    int n;
    cin >> n;
    vector<int> basis(primes.size());
    long long ways = 1;
    for (int c = 0; c < n; c++) {
        int card;
        cin >> card;
        int parity = 0;
        for (size_t i = 0; i < primes.size(); i++)
            for (; card % primes[i] == 0; card /= primes[i]) parity ^= 1 << i;

        for (size_t digit = primes.size(); digit-- > 0 && parity;) {
            if (!(parity >> digit & 1)) continue;
            if (!basis[digit]) {
                basis[digit] = parity;
                break;
            }
            parity ^= basis[digit];
        }
        if (!parity) ways = ways * 2 % mod;
    }
    cout << (ways - 1 + mod) % mod << '\n';
}
