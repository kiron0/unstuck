#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> extra(n);
    for (long long &baskets : extra) cin >> baskets;
    for (long long &baskets : extra) {
        int need;
        cin >> need;
        baskets -= need;
    }
    vector<vector<pair<int, int>>> links(n);
    for (int i = 1; i < n; i++) {
        int a, b, d;
        cin >> a >> b >> d;
        links[a - 1].push_back({b - 1, d});
        links[b - 1].push_back({a - 1, d});
    }

    vector<int> above(n, -1), lengths(n), order = {0};
    order.reserve(n);
    for (int i = 0; i < n; i++) {
        int hut = order[i];
        for (auto [next, length] : links[hut]) {
            if (next == above[hut]) continue;
            above[next] = hut;
            lengths[next] = length;
            order.push_back(next);
        }
    }

    long long total = 0;
    for (int i = n - 1; i > 0; i--) {
        int hut = order[i];
        total += lengths[hut] * abs(extra[hut]);
        extra[above[hut]] += extra[hut];
    }
    cout << total << '\n';
}
