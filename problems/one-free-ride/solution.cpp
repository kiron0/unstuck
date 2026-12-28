#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> buses(n);
    for (int i = 0; i < m; i++) {
        int a, b, price;
        cin >> a >> b >> price;
        buses[a - 1].push_back({b - 1, price});
        buses[b - 1].push_back({a - 1, price});
    }

    const long long FAR = LLONG_MAX;
    vector<long long> best(2 * n, FAR);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    auto visit = [&](int state, long long cost) {
        if (cost >= best[state]) return;
        best[state] = cost;
        heap.push({cost, state});
    };

    visit(0, 0);
    while (!heap.empty()) {
        auto [cost, state] = heap.top();
        heap.pop();
        if (cost > best[state]) continue;
        int used = state & 1;
        for (auto [town, price] : buses[state / 2]) {
            visit(2 * town + used, cost + price);
            if (!used) visit(2 * town + 1, cost);
        }
    }

    cout << (best.back() == FAR ? -1 : best.back()) << '\n';
}
