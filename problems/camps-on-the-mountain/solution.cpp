#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long c;
    cin >> n >> c;
    vector<long long> heights(n), cost(n);
    for (auto& height : heights) cin >> height;

    auto meet = [&](int one, int other) {
        long long up = cost[other] + heights[other] * heights[other] - cost[one] - heights[one] * heights[one];
        long long step = 2 * (heights[other] - heights[one]);
        return (up + step - 1) / step;
    };

    deque<pair<int, long long>> lines = {{0, 0}};
    for (int camp = 1; camp < n; camp++) {
        while (lines.size() > 1 && lines[1].second <= heights[camp]) lines.pop_front();
        int start = lines[0].first;
        long long climb = heights[camp] - heights[start];
        cost[camp] = cost[start] + climb * climb + c;
        while (lines.size() > 1 && meet(lines.back().first, camp) <= lines.back().second) lines.pop_back();
        lines.push_back({camp, meet(lines.back().first, camp)});
    }
    cout << cost[n - 1] << '\n';
}
