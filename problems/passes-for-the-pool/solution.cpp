#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    size_t n, k;
    cin >> n >> k;
    vector<int> days(n);
    for (int &day : days) cin >> day;
    vector<pair<int, int>> passes(k);
    for (auto &[length, price] : passes) cin >> length >> price;

    vector<size_t> first(k);
    vector<long long> cost(n + 1);
    for (size_t i = 0; i < n; i++) {
        cost[i + 1] = LLONG_MAX;
        for (size_t kind = 0; kind < k; kind++) {
            auto [length, price] = passes[kind];
            while (days[first[kind]] <= days[i] - length) first[kind]++;
            cost[i + 1] = min(cost[i + 1], cost[first[kind]] + price);
        }
    }
    cout << cost[n] << '\n';
}
