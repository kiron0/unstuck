#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;

    vector<int> older(n + 1), depth(n + 1);
    older[1] = 1;
    for (int recipe = 2; recipe <= n; recipe++) {
        cin >> older[recipe];
        depth[recipe] = depth[older[recipe]] + 1;
    }

    vector<vector<int>> jumps = {older};
    while ((1 << jumps.size()) < n) {
        vector<int> next(n + 1);
        const auto &half = jumps.back();
        for (int recipe = 1; recipe <= n; recipe++) next[recipe] = half[half[recipe]];
        jumps.push_back(next);
    }

    while (q--) {
        int a, b;
        cin >> a >> b;
        if (depth[a] < depth[b]) swap(a, b);
        int gap = depth[a] - depth[b];
        for (int level = 0; level < (int)jumps.size(); level++) {
            if (gap >> level & 1) a = jumps[level][a];
        }
        if (a != b) {
            for (int level = jumps.size() - 1; level >= 0; level--) {
                if (jumps[level][a] != jumps[level][b]) {
                    a = jumps[level][a];
                    b = jumps[level][b];
                }
            }
            a = older[a];
        }
        cout << a << '\n';
    }
}
