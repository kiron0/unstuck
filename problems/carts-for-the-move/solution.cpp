#include <bits/stdc++.h>
using namespace std;

struct Offer {
    long long fixed = LLONG_MAX / 2, rate = 0;
    long long price(long long x) const { return fixed + rate * x; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int size = 1 << 20;
    vector<Offer> tree(2 * size);
    int q;
    cin >> q;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            Offer offer;
            cin >> offer.fixed >> offer.rate;
            int place = 1, left = 0, half = size / 2;
            while (true) {
                int middle = left + half;
                if (offer.price(middle) < tree[place].price(middle)) swap(offer, tree[place]);
                if (half == 0) break;
                place *= 2;
                if (offer.rate < tree[place / 2].rate) {
                    place++;
                    left = middle;
                }
                half /= 2;
            }
        } else {
            int x;
            cin >> x;
            long long best = LLONG_MAX;
            for (int place = size + x; place; place /= 2) best = min(best, tree[place].price(x));
            cout << best << '\n';
        }
    }
}
