#include <bits/stdc++.h>
using namespace std;

using Selection = pair<long long, int>;

vector<Selection> selections(const vector<int> &prices, int from, int to) {
    vector<Selection> list = {{0, 0}};
    for (int i = from; i < to; i++) {
        int size = list.size();
        for (int j = 0; j < size; j++) list.push_back({list[j].first + prices[i], list[j].second + 1});
    }
    sort(list.begin(), list.end());
    return list;
}

int main() {
    int n, k, x;
    cin >> n >> k >> x;
    vector<int> prices(n);
    for (int &price : prices) cin >> price;

    auto left = selections(prices, 0, n / 2);
    auto right = selections(prices, n / 2, n);

    long long ways = 0;
    for (auto [sum, size] : right) {
        auto [low, high] = equal_range(left.begin(), left.end(), Selection(x - sum, k - size));
        ways += high - low;
    }

    cout << ways << '\n';
}
