#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<unsigned> seen(k, 0);
    seen[0] = ~0u;
    for (int i = 0; i < n; i++) {
        unsigned note;
        cin >> note;
        unsigned last = seen[k - 1];
        for (int times = k - 1; times > 0; times--) {
            seen[times] = (seen[times] & ~note) | (seen[times - 1] & note);
        }
        seen[0] = (seen[0] & ~note) | (last & note);
    }
    cout << seen[n % k] << ' ' << n % k << '\n';
}
