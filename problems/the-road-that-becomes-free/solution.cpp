#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<pair<int, long long>>> roads(n + 1);
    vector<pair<int, int>> list(m), trips(k);
    for (auto &[u, v] : list) {
        long long toll;
        cin >> u >> v >> toll;
        roads[u].push_back({v, toll});
        roads[v].push_back({u, toll});
    }
    for (auto &[a, b] : trips) cin >> a >> b;
    const long long far = 1e15;
    vector<vector<long long>> old(n + 1, vector<long long>(n + 1, far));
    for (int start = 1; start <= n; start++) {
        vector<long long> &price = old[start];
        set<pair<long long, int>> open{{0, start}};
        price[start] = 0;
        while (!open.empty()) {
            int place = open.begin()->second;
            open.erase(open.begin());
            for (const auto &[next, toll] : roads[place]) {
                if (price[place] + toll >= price[next]) continue;
                open.erase({price[next], next});
                price[next] = price[place] + toll;
                open.insert({price[next], next});
            }
        }
    }
    long long best = LLONG_MAX;
    for (const auto &[u, v] : list) {
        long long total = 0;
        for (const auto &[a, b] : trips) total += min({old[a][b], old[a][u] + old[v][b], old[a][v] + old[u][b]});
        best = min(best, total);
    }
    cout << best << '\n';
}
