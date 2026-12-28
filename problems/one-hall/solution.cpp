#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<array<int, 3>> requests(n);
    for (auto& [last, first, fee] : requests) cin >> first >> last >> fee;
    sort(requests.begin(), requests.end());

    vector<long long> best(n + 1);
    for (int i = 0; i < n; i++) {
        auto [last, first, fee] = requests[i];
        int before = lower_bound(requests.begin(), requests.begin() + i, array<int, 3>{first, 0, 0}) - requests.begin();
        best[i + 1] = max(best[i], best[before] + fee);
    }

    cout << best[n] << '\n';
}
