#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, q;
    cin >> n >> m >> q;
    vector<int> one(n), two(m);
    for (int& weight : one) cin >> weight;
    for (int& weight : two) cin >> weight;

    while (q--) {
        int a, b, c, d, k;
        cin >> a >> b >> c >> d >> k;
        a--;
        c--;
        while (k > 1 && a < b && c < d) {
            int x = min(k / 2, b - a), y = min(k / 2, d - c);
            if (one[a + x - 1] < two[c + y - 1]) {
                a += x;
                k -= x;
            } else {
                c += y;
                k -= y;
            }
        }
        if (a == b) cout << two[c + k - 1] << '\n';
        else if (c == d) cout << one[a + k - 1] << '\n';
        else cout << min(one[a], two[c]) << '\n';
    }
}
