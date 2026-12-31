#include <bits/stdc++.h>
using namespace std;

long long bricks(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (true) {
        total += n * (n - 1) / 2 * (a / m);
        a %= m;
        total += n * (b / m);
        b %= m;

        long long end = a * n + b;
        if (end < m) return total;
        n = end / m;
        b = end % m;
        swap(a, m);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, m, a, b;
        cin >> n >> m >> a >> b;
        cout << bricks(n, m, a, b) << '\n';
    }
}
