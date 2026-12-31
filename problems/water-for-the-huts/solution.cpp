#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> huts(k);
    for (int &hut : huts) cin >> hut;
    vector<vector<pair<int, int>>> links(n + 1);
    while (m--) {
        int a, b, cost;
        cin >> a >> b >> cost;
        links[a].push_back({b, cost});
        links[b].push_back({a, cost});
    }

    const long long none = 1e15;
    int full = (1 << (k - 1)) - 1;
    vector<vector<long long>> table(full + 1, vector<long long>(n + 1, none));
    for (int i = 0; i < k - 1; i++) table[1 << i][huts[i]] = 0;
    for (int set = 1; set <= full; set++) {
        auto &prices = table[set];
        for (int part = (set - 1) & set; part > set - part; part = (part - 1) & set)
            for (int place = 1; place <= n; place++)
                prices[place] = min(prices[place], table[part][place] + table[set - part][place]);

        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
        for (int place = 1; place <= n; place++)
            if (prices[place] < none) heap.push({prices[place], place});
        while (!heap.empty()) {
            auto [price, place] = heap.top();
            heap.pop();
            if (price > prices[place]) continue;
            for (auto [next, cost] : links[place]) {
                if (price + cost >= prices[next]) continue;
                prices[next] = price + cost;
                heap.push({prices[next], next});
            }
        }
    }
    cout << table[full][huts[k - 1]] << '\n';
}
