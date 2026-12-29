#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, n, m;
    cin >> a >> n >> m;

    long long factor = a % m, extra = 1 % m;
    long long total = 0;
    while (n) {
        if (n & 1) total = (total * factor + extra) % m;
        extra = (extra * factor + extra) % m;
        factor = factor * factor % m;
        n >>= 1;
    }
    cout << total << '\n';
}
