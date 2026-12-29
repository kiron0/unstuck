#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n, k;
    cin >> n >> k;
    map<int, long long> pots;
    for (int i = 0; i < n; i++) {
        int glaze;
        cin >> glaze;
        pots[glaze]++;
    }

    long long most = 0, together = 0;
    for (auto [glaze, amount] : pots) {
        if (amount > most) {
            most = amount;
            together = 0;
        }
        if (amount == most) together++;
    }
    cout << max(n, (most - 1) * (k + 1) + together) << '\n';
}
