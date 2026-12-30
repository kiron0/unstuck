#include <bits/stdc++.h>
using namespace std;

struct Line {
    int town, first, period, ride;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<Line>> leaving(n + 1);
    while (m--) {
        int from;
        Line line;
        cin >> from >> line.town >> line.first >> line.period >> line.ride;
        leaving[from].push_back(line);
    }
    vector<int> best(n + 1, INT_MAX);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> open;
    best[1] = 0;
    open.push({0, 1});
    while (!open.empty()) {
        int now = open.top().first, town = open.top().second;
        open.pop();
        if (now > best[town]) continue;
        for (const Line &line : leaving[town]) {
            int start = line.first;
            if (now > start) {
                if (!line.period) continue;
                start += (now - start + line.period - 1) / line.period * line.period;
            }
            int time = start + line.ride;
            if (time < best[line.town]) {
                best[line.town] = time;
                open.push({time, line.town});
            }
        }
    }
    for (int i = 1; i <= n; i++) cout << (best[i] == INT_MAX ? -1 : best[i]) << (i < n ? ' ' : '\n');
}
