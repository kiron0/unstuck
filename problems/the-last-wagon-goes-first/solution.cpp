#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, first;
    long long k;
    cin >> n >> first >> k;
    vector<int> next(n + 1);
    for (int i = 1; i <= n; i++) cin >> next[i];

    int ahead = first, last = first;
    for (long long i = k % n; i > 0; i--) ahead = next[ahead];
    while (next[ahead]) {
        ahead = next[ahead];
        last = next[last];
    }
    next[ahead] = first;
    first = next[last];
    next[last] = 0;

    cout << first << '\n';
    for (int i = 1; i <= n; i++) cout << next[i] << (i < n ? ' ' : '\n');
}
