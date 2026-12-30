#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, b;
    cin >> n >> b;
    long long zeros = LLONG_MAX;
    auto use = [&](long long prime, int times) {
        long long factors = 0;
        for (long long rest = n / prime; rest; rest /= prime) factors += rest;
        zeros = min(zeros, factors / times);
    };
    for (long long prime = 2; prime * prime <= b; prime++) {
        int times = 0;
        while (b % prime == 0) {
            b /= prime;
            times++;
        }
        if (times) use(prime, times);
    }
    if (b > 1) use(b, 1);
    cout << zeros << '\n';
}
