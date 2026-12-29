#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    long long coins;
    cin >> n >> k >> coins;
    vector<pair<int, int>> fairs(n);
    for (auto& [needed, profit] : fairs) cin >> needed >> profit;
    sort(fairs.begin(), fairs.end());

    priority_queue<int> open;
    int next = 0;
    while (k--) {
        while (next < n && fairs[next].first <= coins) open.push(fairs[next++].second);
        if (open.empty()) break;
        coins += open.top();
        open.pop();
    }
    cout << coins << '\n';
}
