#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    vector<int> primes;
    long long root = sqrtl(b);
    vector<bool> small(root + 1);
    for (long long p = 2; p <= root; p++) {
        if (small[p]) continue;
        primes.push_back(p);
        for (long long i = p * p; i <= root; i += p) small[i] = true;
    }

    int n = b - a + 1;
    vector<bool> out(n);
    for (long long p : primes) {
        for (long long i = (p - a % p) % p; i < n; i += p) {
            if (a + i > p) out[i] = true;
        }
    }
    if (a == 1) out[0] = true;

    int winners = 0, last = -1, longest = 0;
    for (int i = 0; i < n; i++) {
        if (out[i]) continue;
        winners++;
        longest = max(longest, i - last - 1);
        last = i;
    }
    cout << winners << ' ' << max(longest, n - last - 1) << '\n';
}
