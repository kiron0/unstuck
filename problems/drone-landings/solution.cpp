#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];

    while (q--) {
        long long x, y;
        cin >> x >> y;
        bool inside = false, coast = false;
        for (int i = 0; i < n; i++) {
            int j = (i + 1) % n;
            long long turn = (xs[j] - xs[i]) * (y - ys[i]) - (ys[j] - ys[i]) * (x - xs[i]);
            bool near = min(xs[i], xs[j]) <= x && x <= max(xs[i], xs[j]) && min(ys[i], ys[j]) <= y && y <= max(ys[i], ys[j]);
            if (turn == 0 && near) coast = true;
            if ((ys[i] > y) != (ys[j] > y) && (turn > 0) == (ys[j] > ys[i])) inside = !inside;
        }
        cout << (coast ? "Coast" : inside ? "Land" : "Water") << '\n';
    }
}
