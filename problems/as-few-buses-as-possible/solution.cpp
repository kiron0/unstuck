#include <bits/stdc++.h>
using namespace std;

struct Trip {
    int leave, arrive, from, to;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, p;
    cin >> n >> p;
    vector<vector<int>> minutes(p + 1, vector<int>(p + 1));
    for (int x = 1; x <= p; x++) {
        for (int y = 1; y <= p; y++) cin >> minutes[x][y];
    }
    vector<Trip> trips(n);
    for (auto& [leave, arrive, from, to] : trips) cin >> leave >> arrive >> from >> to;

    vector<vector<int>> followers(n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (trips[i].arrive + minutes[trips[i].to][trips[j].from] <= trips[j].leave) followers[i].push_back(j);
        }
    }

    vector<int> after(n, -1), before(n, -1), level(n);
    function<bool(int)> link = [&](int trip) {
        for (int next : followers[trip]) {
            int rival = before[next];
            if (rival < 0 || (level[rival] == level[trip] + 1 && link(rival))) {
                after[trip] = next;
                before[next] = trip;
                return true;
            }
        }
        level[trip] = -1;
        return false;
    };

    int buses = n;
    while (true) {
        queue<int> open;
        for (int trip = 0; trip < n; trip++) {
            level[trip] = after[trip] < 0 ? 0 : -1;
            if (after[trip] < 0) open.push(trip);
        }
        while (!open.empty()) {
            int trip = open.front();
            open.pop();
            for (int next : followers[trip]) {
                int rival = before[next];
                if (rival < 0 || level[rival] >= 0) continue;
                level[rival] = level[trip] + 1;
                open.push(rival);
            }
        }
        int saved = 0;
        for (int trip = 0; trip < n; trip++) {
            if (after[trip] < 0 && link(trip)) saved++;
        }
        if (!saved) break;
        buses -= saved;
    }
    cout << buses << '\n';
}
