#include <bits/stdc++.h>
using namespace std;

struct Rest {
    int flavour = 0, number = 0;
};

Rest join(Rest a, Rest b) {
    if (a.flavour == b.flavour) return {a.flavour, a.number + b.number};
    if (a.number >= b.number) return {a.flavour, a.number - b.number};
    return {b.flavour, b.number - a.number};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Rest> tree(2 * n);
    vector<vector<int>> places(100001);
    for (int i = 0; i < n; i++) {
        int flavour;
        cin >> flavour;
        tree[n + i] = {flavour, 1};
        places[flavour].push_back(i + 1);
    }
    for (int i = n - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);

    while (q--) {
        int from, to;
        cin >> from >> to;
        Rest rest;
        for (int a = from - 1 + n, b = to + n; a < b; a /= 2, b /= 2) {
            if (a % 2) rest = join(rest, tree[a++]);
            if (b % 2) rest = join(rest, tree[--b]);
        }
        auto &list = places[rest.flavour];
        auto count = upper_bound(list.begin(), list.end(), to) - lower_bound(list.begin(), list.end(), from);
        cout << (2 * count > to - from + 1 ? rest.flavour : 0) << '\n';
    }
}
