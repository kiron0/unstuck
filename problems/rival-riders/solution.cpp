#include <bits/stdc++.h>
using namespace std;

const int MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> roads(n + 1);
    while (m--) {
        int from, to, minutes;
        cin >> from >> to >> minutes;
        roads[from].push_back({to, minutes});
    }

    vector<int> best(n + 1, INT_MAX), ways(n + 1);
    best[1] = 0;
    ways[1] = 1;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [time, at] = heap.top();
        heap.pop();
        if (time > best[at]) continue;
        for (auto [to, minutes] : roads[at]) {
            int arrive = time + minutes;
            if (arrive < best[to]) {
                best[to] = arrive;
                ways[to] = 0;
                heap.push({arrive, to});
            }
            if (arrive == best[to]) ways[to] = (ways[to] + ways[at]) % MOD;
        }
    }

    if (best[n] == INT_MAX) cout << "-1\n";
    else cout << best[n] << ' ' << ways[n] << '\n';
}
