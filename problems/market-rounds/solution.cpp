#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, w;
    cin >> n >> w;
    vector<pair<int, int>> stalls(n);
    for (auto &[close, open] : stalls) cin >> open >> close;
    sort(stalls.begin(), stalls.end());

    int rounds = 0, start = -1;
    for (auto [close, open] : stalls) {
        if (open <= start) continue;
        rounds++;
        start = close - w;
    }

    cout << rounds << '\n';
}
