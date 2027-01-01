#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> before(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> before[i];
        before[i] ^= before[i - 1];
    }
    while (q--) {
        int a, b;
        cin >> a >> b;
        cout << (before[b] ^ before[a - 1]) << '\n';
    }
}
