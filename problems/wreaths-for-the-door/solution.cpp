#include <bits/stdc++.h>
using namespace std;

const long long prime = 1'000'000'007;

long long power(long long base, long long exponent) {
    long long result = 1;
    for (; exponent; exponent >>= 1) {
        if (exponent & 1) result = result * base % prime;
        base = base * base % prime;
    }
    return result;
}

int phi(int n) {
    int result = n;
    for (int p = 2; p * p <= n; p++) {
        if (n % p) continue;
        result -= result / p;
        while (n % p == 0) n /= p;
    }
    return n > 1 ? result - result / n : result;
}

int main() {
    int n, k;
    cin >> n >> k;
    long long total = 0;
    for (int d = 1; d <= n; d++) {
        if (n % d == 0) total = (total + phi(n / d) * power(k, d)) % prime;
    }
    cout << total * power(n, prime - 2) % prime << '\n';
}
