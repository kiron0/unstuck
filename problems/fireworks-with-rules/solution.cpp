#include <bits/stdc++.h>
using namespace std;

struct Arrow {
    int from, to, gap;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Arrow> arrows(m);
    for (Arrow &arrow : arrows) {
        string kind;
        cin >> kind >> arrow.from >> arrow.to >> arrow.gap;
        if (kind == "max") {
            swap(arrow.from, arrow.to);
            arrow.gap = -arrow.gap;
        }
    }
    vector<long long> times(n + 1);
    bool changed = true;
    for (int round = 0; round < n && changed; round++) {
        changed = false;
        for (const Arrow &arrow : arrows) {
            long long earliest = times[arrow.from] + arrow.gap;
            if (earliest <= times[arrow.to]) continue;
            times[arrow.to] = earliest;
            changed = true;
        }
    }
    if (changed) {
        cout << "impossible\n";
        return 0;
    }
    for (int i = 1; i <= n; i++) cout << times[i] << (i < n ? ' ' : '\n');
}
