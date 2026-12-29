#include <bits/stdc++.h>
using namespace std;

struct Node {
    long long sum = 0, mark = 0;
};

int n, q;
vector<Node> tree;

void water(int node, int low, int high, int l, int r, int v) {
    if (r < low || high < l) return;
    tree[node].sum += (long long)v * (min(r, high) - max(l, low) + 1);
    if (l <= low && high <= r) {
        tree[node].mark += v;
        return;
    }
    int middle = (low + high) / 2;
    water(2 * node, low, middle, l, r, v);
    water(2 * node + 1, middle + 1, high, l, r, v);
}

long long total(int node, int low, int high, int l, int r) {
    if (r < low || high < l) return 0;
    if (l <= low && high <= r) return tree[node].sum;
    int middle = (low + high) / 2;
    return tree[node].mark * (min(r, high) - max(l, low) + 1) + total(2 * node, low, middle, l, r) +
           total(2 * node + 1, middle + 1, high, l, r);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> q;
    tree.resize(4 * n);
    while (q--) {
        int kind, l, r, v;
        cin >> kind >> l >> r;
        if (kind == 1) {
            cin >> v;
            water(1, 1, n, l, r, v);
        } else {
            cout << total(1, 1, n, l, r) << '\n';
        }
    }
}
