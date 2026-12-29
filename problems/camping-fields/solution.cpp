#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    int size = 1;
    while (size < n) size *= 2;

    vector<int> most(2 * size, -1);
    for (int i = 0; i < n; i++) cin >> most[size + i];
    auto repair = [&](int node) { most[node] = max(most[2 * node], most[2 * node + 1]); };
    for (int node = size - 1; node > 0; node--) repair(node);
    auto add = [&](int leaf, int places) {
        most[leaf] += places;
        for (int node = leaf / 2; node > 0; node /= 2) repair(node);
    };

    vector<pair<int, int>> stays;
    while (q--) {
        char kind;
        int value;
        cin >> kind >> value;
        if (kind == '-') {
            auto [leaf, group] = stays[value - 1];
            add(leaf, group);
            continue;
        }

        if (most[1] < value) {
            stays.push_back({0, 0});
            cout << "0\n";
            continue;
        }
        int node = 1;
        while (node < size) {
            node *= 2;
            if (most[node] < value) node++;
        }
        add(node, -value);
        stays.push_back({node, value});
        cout << node - size + 1 << '\n';
    }
}
