#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> line(n), tree(n + 1);
    long long swaps = 0;
    for (int i = 0; i < n; i++) {
        cin >> line[i];
        swaps += i;
        for (int at = line[i]; at > 0; at -= at & -at) swaps -= tree[at];
        for (int at = line[i]; at <= n; at += at & -at) tree[at]++;
    }

    pair<long long, int> best = {swaps, 0};
    for (int i = 1; i < n; i++) {
        swaps += n + 1 - 2LL * line[i - 1];
        best = min(best, {swaps, i});
    }
    cout << best.first << ' ' << best.second << '\n';
}
