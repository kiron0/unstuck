#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long road, range;
    cin >> n >> road >> range;
    vector<pair<long long, long long>> cafes(n);
    for (auto &[place, gift] : cafes) cin >> place >> gift;
    cafes.push_back({road, 0});

    priority_queue<long long> offers;
    int stops = 0;
    for (auto [place, gift] : cafes) {
        while (range < place && !offers.empty()) {
            range += offers.top();
            offers.pop();
            stops++;
        }
        if (range < place) {
            cout << -1 << '\n';
            return 0;
        }
        offers.push(gift);
    }
    cout << stops << '\n';
}
