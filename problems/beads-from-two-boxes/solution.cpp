#include <bits/stdc++.h>
using namespace std;

const long long mod = 1000000007;

long long power(long long base, long long exponent) {
    if (exponent == 0) return 1;
    long long half = power(base * base % mod, exponent / 2);
    return exponent % 2 ? half * base % mod : half;
}

int main() {
    long long n, a, b;
    cin >> n >> a >> b;
    long long pairs = power(a * b % mod, n / 2);
    cout << (n % 2 ? pairs * a % mod : pairs) << '\n';
}
