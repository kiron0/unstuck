#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> bikes(n + 1);
    for (int i = 1; i <= n; i++) cin >> bikes[i];
    vector<vector<pair<int, long long>>> roads(n + 1);
    while (m--) {
        int u, v;
        long long length;
        cin >> u >> v >> length;
        roads[u].push_back({v, length});
        roads[v].push_back({u, length});
    }
    vector<vector<long long>> best(n + 1, vector<long long>(1001, LLONG_MAX));
    using Entry = tuple<long long, int, int>;
    priority_queue<Entry, vector<Entry>, greater<Entry>> heap;
    best[1][bikes[1]] = 0;
    heap.push({0, 1, bikes[1]});
    while (!heap.empty()) {
        auto [time, town, slow] = heap.top();
        heap.pop();
        if (town == n) {
            cout << time << '\n';
            break;
        }
        if (time > best[town][slow]) continue;
        for (const auto &[next, length] : roads[town]) {
            int bike = min(slow, bikes[next]);
            long long arrival = time + length * slow;
            if (arrival >= best[next][bike]) continue;
            best[next][bike] = arrival;
            heap.push({arrival, next, bike});
        }
    }
}
