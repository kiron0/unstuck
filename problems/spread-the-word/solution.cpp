#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<int> cost(n);
    for (int &c : cost) cin >> c;
    vector<vector<int>> tells(n), hearsFrom(n);
    while (m--) {
        int a, b;
        cin >> a >> b;
        tells[a - 1].push_back(b - 1);
        hearsFrom[b - 1].push_back(a - 1);
    }

    vector<int> order, done(n);
    vector<bool> seen(n);
    for (int first = 0; first < n; first++) {
        if (seen[first]) continue;
        vector<int> path = {first};
        seen[first] = true;
        while (!path.empty()) {
            int person = path.back();
            if (done[person] < (int)tells[person].size()) {
                int next = tells[person][done[person]++];
                if (!seen[next]) {
                    seen[next] = true;
                    path.push_back(next);
                }
            } else {
                order.push_back(person);
                path.pop_back();
            }
        }
    }
    reverse(order.begin(), order.end());

    vector<int> group(n, -1);
    long long total = 0;
    int groups = 0;
    for (int first : order) {
        if (group[first] >= 0) continue;
        vector<int> members = {first};
        group[first] = groups;
        bool hears = false;
        int cheapest = cost[first];
        for (size_t i = 0; i < members.size(); i++) {
            cheapest = min(cheapest, cost[members[i]]);
            for (int other : hearsFrom[members[i]]) {
                if (group[other] < 0) {
                    group[other] = groups;
                    members.push_back(other);
                } else if (group[other] != groups) {
                    hears = true;
                }
            }
        }
        if (!hears) total += cheapest;
        groups++;
    }

    cout << total << '\n';
}
