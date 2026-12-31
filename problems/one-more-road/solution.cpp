#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> links(n + 1);
    for (int road = 0; road < m; road++) {
        int a, b;
        cin >> a >> b;
        links[a].push_back({b, road});
        links[b].push_back({a, road});
    }

    vector<int> arrival(n + 1, -1), above(n + 1), by(n + 1, -1), order = {1}, open = {1};
    vector<size_t> used(n + 1);
    arrival[1] = 0;
    while (!open.empty()) {
        int village = open.back();
        if (used[village] == links[village].size()) {
            open.pop_back();
            continue;
        }
        auto [next, road] = links[village][used[village]++];
        if (arrival[next] >= 0) continue;
        arrival[next] = (int)order.size();
        above[next] = village;
        by[next] = road;
        order.push_back(next);
        open.push_back(next);
    }

    vector<int> lowest(n + 1), deepest(n + 1);
    int weak = 0, longest = 0;
    for (int i = n - 1; i > 0; i--) {
        int village = order[i];
        lowest[village] = arrival[village];
        for (auto [next, road] : links[village]) {
            if (road == by[village]) continue;
            lowest[village] = min(lowest[village], by[next] == road ? lowest[next] : arrival[next]);
        }
        int length = lowest[village] == arrival[village];
        int upper = above[village];
        weak += length;
        longest = max(longest, deepest[upper] + deepest[village] + length);
        deepest[upper] = max(deepest[upper], deepest[village] + length);
    }
    cout << weak << ' ' << weak - longest << '\n';
}
