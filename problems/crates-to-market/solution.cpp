#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<int>> leaving(n + 1);
    vector<int> target, room, prices;
    for (int i = 0; i < m; i++) {
        int a, b, r, c;
        cin >> a >> b >> r >> c;
        leaving[a].push_back(2 * i);
        leaving[b].push_back(2 * i + 1);
        target.insert(target.end(), {b, a});
        room.insert(room.end(), {r, 0});
        prices.insert(prices.end(), {c, -c});
    }

    long long total = 0;
    while (k) {
        vector<int> best(n + 1, INT_MAX), used(n + 1, -1);
        vector<bool> waits(n + 1);
        deque<int> waiting = {1};
        best[1] = 0;
        while (!waiting.empty()) {
            int town = waiting.front();
            waiting.pop_front();
            waits[town] = false;
            for (int edge : leaving[town]) {
                int next = target[edge], price = best[town] + prices[edge];
                if (!room[edge] || price >= best[next]) continue;
                best[next] = price;
                used[next] = edge;
                if (!waits[next]) waiting.push_back(next);
                waits[next] = true;
            }
        }
        if (used[n] < 0) break;

        int crates = k;
        for (int town = n; town != 1; town = target[used[town] ^ 1]) crates = min(crates, room[used[town]]);
        for (int town = n; town != 1; town = target[used[town] ^ 1]) {
            room[used[town]] -= crates;
            room[used[town] ^ 1] += crates;
        }
        k -= crates;
        total += (long long)crates * best[n];
    }
    cout << (k ? -1 : total) << '\n';
}
