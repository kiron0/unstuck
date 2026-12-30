#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, tank;
    cin >> n >> m >> tank;
    vector<int> prices(n);
    for (int& price : prices) cin >> price;
    vector<vector<pair<int, int>>> near(n);
    while (m--) {
        int one, other, need;
        cin >> one >> other >> need;
        near[one - 1].push_back({other - 1, need});
        near[other - 1].push_back({one - 1, need});
    }

    vector<vector<bool>> done(n, vector<bool>(tank + 1));
    vector<vector<pair<int, int>>> ring(101);
    ring[0].push_back({0, 0});
    size_t open = 1;
    for (int cost = 0; open; cost++) {
        auto& now = ring[cost % 101];
        for (size_t i = 0; i < now.size(); i++) {
            auto [village, litres] = now[i];
            open--;
            if (done[village][litres]) continue;
            done[village][litres] = true;
            if (village == n - 1) {
                cout << cost << '\n';
                return 0;
            }
            if (litres < tank) {
                ring[(cost + prices[village]) % 101].push_back({village, litres + 1});
                open++;
            }
            for (auto [next, need] : near[village]) {
                if (need > litres || done[next][litres - need]) continue;
                now.push_back({next, litres - need});
                open++;
            }
        }
        now.clear();
    }
    cout << -1 << '\n';
}
