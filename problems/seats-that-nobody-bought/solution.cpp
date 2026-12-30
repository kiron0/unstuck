#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> before(n);
    for (int i = 0; i < n; i++) {
        cin >> before[i];
        before[i] -= i + 1;
    }
    while (q--) {
        int k;
        cin >> k;
        long long passed = lower_bound(before.begin(), before.end(), k) - before.begin();
        cout << k + passed << (q ? ' ' : '\n');
    }
}
