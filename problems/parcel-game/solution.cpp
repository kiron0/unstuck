#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> jump(n + 1), at(q), passes(q);
    for (int i = 1; i <= n; i++) cin >> jump[i];
    for (int i = 0; i < q; i++) cin >> at[i] >> passes[i];

    for (int bit = 0; bit < 30; bit++) {
        for (int i = 0; i < q; i++) {
            if (passes[i] >> bit & 1) at[i] = jump[at[i]];
        }
        vector<int> twice(n + 1);
        for (int i = 1; i <= n; i++) twice[i] = jump[jump[i]];
        jump = twice;
    }

    for (int player : at) cout << player << '\n';
}
