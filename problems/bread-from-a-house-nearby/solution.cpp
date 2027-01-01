#include <bits/stdc++.h>
using namespace std;

struct Part {
    int first, last, size;
};

Part join(const Part &a, const Part &b) {
    return {min(a.first, b.first + a.size), min(b.last, a.last + b.size), a.size + b.size};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    int width = 1;
    while (width < n) width *= 2;
    const int never = 1500000000;
    vector<Part> tree(2 * width, {never, never, 1});
    for (int i = 0; i < n; i++) {
        int price;
        cin >> price;
        tree[width + i] = {price, price, 1};
    }
    for (int i = width - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);

    while (q--) {
        int kind, house;
        cin >> kind >> house;
        int i = width + house - 1;
        if (kind == 1) {
            int price;
            cin >> price;
            tree[i] = {price, price, 1};
            while (i > 1) {
                i /= 2;
                tree[i] = join(tree[2 * i], tree[2 * i + 1]);
            }
            continue;
        }
        int best = tree[i].first, toFirst = 0, toLast = 0;
        while (i > 1) {
            const Part &other = tree[i ^ 1];
            if (i % 2) {
                best = min(best, other.last + toFirst + 1);
                toFirst += other.size;
            } else {
                best = min(best, other.first + toLast + 1);
                toLast += other.size;
            }
            i /= 2;
        }
        cout << best << '\n';
    }
}
