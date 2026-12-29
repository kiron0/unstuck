#include <bits/stdc++.h>
using namespace std;

using big = unsigned long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<array<big, 3>> tree(n + 3);
    auto change = [&](big place, big value) {
        for (big i = place; i < tree.size(); i += i & -i) {
            tree[i][0] += value;
            tree[i][1] += value * place;
            tree[i][2] += value * place * place;
        }
    };
    auto until = [&](big house) {
        big count = 0, places = 0, squares = 0;
        for (big i = house; i; i &= i - 1) {
            count += tree[i][0];
            places += tree[i][1];
            squares += tree[i][2];
        }
        big next = house + 1;
        return (count * next * (next + 1) - places * (2 * next + 1) + squares) / 2;
    };

    while (q--) {
        int kind;
        big a, b;
        cin >> kind >> a >> b;
        if (kind == 1) {
            change(a, 1);
            change(b + 1, -(b - a + 2));
            change(b + 2, b - a + 1);
        } else {
            cout << until(b) - until(a - 1) << '\n';
        }
    }
}
