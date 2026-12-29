#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<pair<int, int>>> lines(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        lines[a].push_back({b, c});
    }

    vector<int> visits(n + 1);
    vector<long long> prices;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    heap.push({0, 1});
    while (!heap.empty() && (int)prices.size() < k) {
        auto [price, town] = heap.top();
        heap.pop();
        if (visits[town] == k) continue;
        visits[town]++;
        if (town == n) prices.push_back(price);
        for (auto [other, cost] : lines[town]) {
            if (visits[other] < k) heap.push({price + cost, other});
        }
    }

    if (prices.empty()) prices.push_back(-1);
    for (size_t i = 0; i < prices.size(); i++) cout << (i ? " " : "") << prices[i];
    cout << '\n';
}
