#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> prices(n);
    for (int& price : prices) cin >> price;

    vector<int> gains;
    vector<pair<int, int>> open;
    for (int day = 0; day < n; day++) {
        while (day + 1 < n && prices[day + 1] <= prices[day]) day++;
        int low = prices[day];
        while (day + 1 < n && prices[day + 1] >= prices[day]) day++;
        int high = prices[day];
        while (!open.empty() && open.back().first >= low) {
            gains.push_back(open.back().second - open.back().first);
            open.pop_back();
        }
        while (!open.empty() && open.back().second <= high) {
            gains.push_back(open.back().second - low);
            low = open.back().first;
            open.pop_back();
        }
        open.push_back({low, high});
    }
    for (auto [low, high] : open) gains.push_back(high - low);

    sort(gains.rbegin(), gains.rend());
    gains.resize(min<int>(k, gains.size()));
    cout << accumulate(gains.begin(), gains.end(), 0LL) << '\n';
}
