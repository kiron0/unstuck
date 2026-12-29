#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<long long, int>> starts;
    int best = 0, start = 0;
    for (int last = 1; last <= n; last++) {
        long long size;
        cin >> size;
        starts.push_back({size, last});
        vector<pair<long long, int>> next;
        for (auto [divisor, first] : starts) {
            divisor = gcd(divisor, size);
            if (divisor > 1 && (next.empty() || next.back().first != divisor)) next.push_back({divisor, first});
        }
        starts = next;
        if (!starts.empty() && last - starts[0].second + 1 > best) {
            start = starts[0].second;
            best = last - start + 1;
        }
    }
    cout << best;
    if (best) cout << ' ' << start;
    cout << '\n';
}
