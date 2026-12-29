#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> people(n);
    for (auto& [price, speaks] : people) {
        int amount;
        cin >> price >> amount;
        speaks = 0;
        while (amount--) {
            int language;
            cin >> language;
            speaks |= 1 << (language - 1);
        }
    }

    int full = (1 << m) - 1;
    const int NEVER = 1e9;
    vector<int> best(full + 1, NEVER);
    best[0] = 0;
    for (int covered = 0; covered < full; covered++) {
        if (best[covered] == NEVER) continue;
        int missing = ~covered & (covered + 1);
        for (auto [price, speaks] : people) {
            if (!(speaks & missing)) continue;
            int& known = best[covered | speaks];
            known = min(known, best[covered] + price);
        }
    }
    cout << (best[full] == NEVER ? -1 : best[full]) << '\n';
}
