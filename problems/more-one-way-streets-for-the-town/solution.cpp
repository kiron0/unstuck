#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> ahead(n + 1), back(n + 1);
    vector<pair<int, int>> streets(m);
    for (auto& [a, b] : streets) {
        cin >> a >> b;
        ahead[a].push_back(b);
        back[b].push_back(a);
    }

    vector<int> order, pointer(n + 1);
    vector<bool> seen(n + 1);
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        vector<int> way = {start};
        seen[start] = true;
        while (!way.empty()) {
            int place = way.back();
            if (pointer[place] < (int)ahead[place].size()) {
                int target = ahead[place][pointer[place]++];
                if (!seen[target]) {
                    seen[target] = true;
                    way.push_back(target);
                }
            } else {
                order.push_back(place);
                way.pop_back();
            }
        }
    }

    vector<int> group(n + 1, -1);
    int groups = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (group[order[i]] >= 0) continue;
        vector<int> way = {order[i]};
        group[order[i]] = groups;
        while (!way.empty()) {
            int place = way.back();
            way.pop_back();
            for (int source : back[place]) {
                if (group[source] >= 0) continue;
                group[source] = groups;
                way.push_back(source);
            }
        }
        groups++;
    }

    if (groups == 1) {
        cout << "0\n";
        return 0;
    }
    vector<int> way_in(groups), way_out(groups);
    for (auto [a, b] : streets) {
        if (group[a] == group[b]) continue;
        way_out[group[a]] = 1;
        way_in[group[b]] = 1;
    }
    cout << max(count(way_in.begin(), way_in.end(), 0), count(way_out.begin(), way_out.end(), 0)) << "\n";
}
