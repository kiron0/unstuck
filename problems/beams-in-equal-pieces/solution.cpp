#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> tree(2 * n);
    for (int i = 0; i < n; i++) cin >> tree[n + i];
    for (int part = n - 1; part > 0; part--) tree[part] = gcd(tree[2 * part], tree[2 * part + 1]);

    auto fits = [&](int from, int to, int x) {
        int bad = 0;
        for (int l = from + n - 1, r = to + n; l < r; l >>= 1, r >>= 1) {
            for (int part : {l & 1 ? l++ : 0, r & 1 ? --r : 0}) {
                if (part == 0 || tree[part] % x == 0) continue;
                if (bad) return false;
                bad = part;
            }
        }
        while (bad && bad < n) {
            bool left = tree[2 * bad] % x, right = tree[2 * bad + 1] % x;
            if (left && right) return false;
            bad = left ? 2 * bad : 2 * bad + 1;
        }
        return true;
    };

    while (q--) {
        int kind, a, b;
        cin >> kind >> a >> b;
        if (kind == 1) {
            int x;
            cin >> x;
            cout << (fits(a, b, x) ? "yes" : "no") << '\n';
        } else {
            tree[a + n - 1] = b;
            for (int up = (a + n - 1) / 2; up > 0; up /= 2) tree[up] = gcd(tree[2 * up], tree[2 * up + 1]);
        }
    }
}
