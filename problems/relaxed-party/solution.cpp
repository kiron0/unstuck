#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<long long, int>> come(n + 1), stay(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> come[i].first;
        come[i].second = -1;
    }
    vector<int> above(n + 1);
    for (int i = 2; i <= n; i++) cin >> above[i];

    auto add = [](pair<long long, int>& one, pair<long long, int> other) {
        one.first += other.first;
        one.second += other.second;
    };
    for (int i = n; i > 1; i--) {
        add(come[above[i]], stay[i]);
        add(stay[above[i]], max(come[i], stay[i]));
    }

    auto [fun, guests] = max(come[1], stay[1]);
    cout << fun << ' ' << -guests << '\n';
}
