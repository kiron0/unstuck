#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    size_t n, m, k;
    cin >> n >> m >> k;
    vector<long long> dishes(n), sweets(m);
    for (long long &price : dishes) cin >> price;
    for (long long &price : sweets) cin >> price;
    sort(dishes.begin(), dishes.end());
    sort(sweets.begin(), sweets.end());
    using Menu = tuple<long long, size_t, size_t>;
    priority_queue<Menu, vector<Menu>, greater<Menu>> heap;
    heap.push({dishes[0] + sweets[0], 0, 0});
    for (size_t i = 0; i < k; i++) {
        auto [price, dish, sweet] = heap.top();
        heap.pop();
        cout << price << (i + 1 < k ? ' ' : '\n');
        if (sweet + 1 < m) heap.push({dishes[dish] + sweets[sweet + 1], dish, sweet + 1});
        if (!sweet && dish + 1 < n) heap.push({dishes[dish + 1] + sweets[0], dish + 1, 0});
    }
}
