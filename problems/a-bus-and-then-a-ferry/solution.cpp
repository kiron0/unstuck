#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<vector<int>, 2>> links(n);
    while (m--) {
        int a, b, kind;
        cin >> a >> b >> kind;
        links[a - 1][kind].push_back(b - 1);
    }

    vector<array<int, 2>> rides(n, {INT_MAX, INT_MAX});
    rides[0] = {0, 0};
    queue<pair<int, int>> open;
    open.push({0, 0});
    open.push({0, 1});
    while (!open.empty()) {
        auto [stop, last] = open.front();
        open.pop();
        int kind = 1 - last;
        for (int next : links[stop][kind]) {
            if (rides[next][kind] < INT_MAX) continue;
            rides[next][kind] = rides[stop][last] + 1;
            open.push({next, kind});
        }
    }

    for (int stop = 0; stop < n; stop++) {
        int fewest = min(rides[stop][0], rides[stop][1]);
        cout << (fewest < INT_MAX ? fewest : -1) << (stop + 1 < n ? ' ' : '\n');
    }
}
