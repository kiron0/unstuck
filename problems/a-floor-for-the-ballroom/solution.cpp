#include <bits/stdc++.h>
using namespace std;

const long long mod = 1000003;

long long raise(long long base, long long exponent) {
    long long result = 1;
    for (; exponent; exponent /= 2) {
        if (exponent % 2) result = result * base % mod;
        base = base * base % mod;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    long long count = 1, turns = 1, sum = 1, product = 1;
    while (m--) {
        long long prime, power;
        cin >> prime >> power;
        long long pairs = power * (power + 1) / 2 % (mod - 1) * turns % (mod - 1);
        product = raise(product, power + 1) * raise(prime, pairs) % mod;
        sum = sum * ((raise(prime, power + 1) + mod - 1) % mod) % mod * raise(prime - 1, mod - 2) % mod;
        count = count * (power + 1) % mod;
        turns = turns * (power + 1) % (mod - 1);
    }
    cout << count << ' ' << sum << ' ' << product << '\n';
}
