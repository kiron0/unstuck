#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> row(n);
    for (int &tree : row) cin >> tree;
    while (q--) {
        int height;
        cin >> height;
        auto first = lower_bound(row.begin(), row.end(), height);
        auto after = upper_bound(row.begin(), row.end(), height);
        if (first == after) cout << "none\n";
        else cout << first - row.begin() + 1 << ' ' << after - row.begin() << '\n';
    }
}
