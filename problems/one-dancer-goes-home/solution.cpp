#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, first, k;
    cin >> n >> first >> k;
    vector<int> next(n + 1);
    next[0] = first;
    for (int i = 1; i <= n; i++) cin >> next[i];
    int ahead = 0, behind = 0;
    while (k--) ahead = next[ahead];
    while (next[ahead]) {
        ahead = next[ahead];
        behind = next[behind];
    }
    int out = next[behind];
    next[behind] = next[out];
    cout << out << '\n';
    for (int dancer = next[0]; dancer; dancer = next[dancer]) {
        cout << dancer << (next[dancer] ? ' ' : '\n');
    }
}
