#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> cables(m);
    for (auto &[price, a, b] : cables) cin >> a >> b >> price;
    vector<array<int, 3>> sorted = cables;
    sort(sorted.begin(), sorted.end());

    vector<int> above(n + 1), size(n + 1, 1), prices(n + 1, INT_MAX);
    iota(above.begin(), above.end(), 0);
    auto head = [&](int village) {
        while (above[village] != village) village = above[village];
        return village;
    };
    long long total = 0;
    for (const auto &[price, a, b] : sorted) {
        int large = head(a), little = head(b);
        if (large == little) continue;
        if (size[large] < size[little]) swap(large, little);
        above[little] = large;
        size[large] += size[little];
        prices[little] = price;
        total += price;
    }

    for (const auto &[price, one, other] : cables) {
        int a = one, b = other, most = 0;
        while (a != b) {
            if (prices[a] > prices[b]) swap(a, b);
            most = prices[a];
            a = above[a];
        }
        cout << total - most + price << '\n';
    }
}
