#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    long long total = 0, high = 0, low = 0, best = LLONG_MIN, worst = LLONG_MAX;
    while (n--) {
        long long money;
        cin >> money;
        high = max(high, 0LL) + money;
        low = min(low, 0LL) + money;
        best = max(best, high);
        worst = min(worst, low);
        total += money;
    }

    cout << (best < 0 ? best : max(best, total - worst)) << '\n';
}
