#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, start, goal, rides;
    cin >> n >> m >> start >> goal >> rides;
    vector<vector<pair<int, int>>> buses(n + 1);
    while (m--) {
        int a, b, price;
        cin >> a >> b >> price;
        buses[a].push_back({b, price});
    }

    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> open;
    vector<int> fewest(n + 1, INT_MAX);
    open.push({0, 0, start});
    while (!open.empty()) {
        auto [cost, used, town] = open.top();
        open.pop();
        if (town == goal) {
            cout << cost << '\n';
            return 0;
        }
        if (used >= fewest[town]) continue;
        fewest[town] = used;
        if (used == rides) continue;
        for (auto [other, price] : buses[town]) {
            if (used + 1 < fewest[other]) open.push({cost + price, used + 1, other});
        }
    }
    cout << -1 << '\n';
}
