#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];

    long long twice = 0, border = 0;
    for (int i = 0; i < n; i++) {
        int next = (i + 1) % n;
        twice += (x[i] + x[next]) * (y[next] - y[i]);
        border += gcd(x[next] - x[i], y[next] - y[i]);
    }
    cout << (abs(twice) - border) / 2 + 1 << ' ' << border << '\n';
}
