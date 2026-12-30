#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    array<int, 3> starts;
    for (int &start : starts) cin >> start;
    vector<vector<pair<int, int>>> near(n + 1);
    while (m--) {
        int a, b, price;
        cin >> a >> b >> price;
        near[a].push_back({b, price});
        near[b].push_back({a, price});
    }
    vector<long long> total(n + 1);
    for (int start : starts) {
        vector<long long> prices(n + 1, LLONG_MAX);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> waiting;
        prices[start] = 0;
        waiting.push({0, start});
        while (!waiting.empty()) {
            auto [price, place] = waiting.top();
            waiting.pop();
            if (price > prices[place]) continue;
            for (const auto &[next, more] : near[place]) {
                if (price + more >= prices[next]) continue;
                prices[next] = price + more;
                waiting.push({prices[next], next});
            }
        }
        for (int i = 1; i <= n; i++) total[i] += prices[i];
    }
    auto best = min_element(total.begin() + 1, total.end());
    cout << *best << ' ' << best - total.begin() << '\n';
}
