#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> gifts(n + 1);
    for (int i = 1; i <= n; i++) cin >> gifts[i];
    vector<vector<int>> out(n + 1), in(n + 1);
    while (m--) {
        int a, b;
        cin >> a >> b;
        out[a].push_back(b);
        in[b].push_back(a);
    }

    vector<int> finished, group(n + 1, -1);
    vector<size_t> tried(n + 1);
    vector<bool> seen(n + 1);
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        vector<int> path{start};
        seen[start] = true;
        while (!path.empty()) {
            int square = path.back();
            if (tried[square] == out[square].size()) {
                finished.push_back(square);
                path.pop_back();
                continue;
            }
            int other = out[square][tried[square]++];
            if (!seen[other]) {
                seen[other] = true;
                path.push_back(other);
            }
        }
    }

    vector<long long> best;
    for (auto it = finished.rbegin(); it != finished.rend(); ++it) {
        if (group[*it] >= 0) continue;
        int id = static_cast<int>(best.size());
        long long sum = 0, before = 0;
        vector<int> path{*it};
        group[*it] = id;
        while (!path.empty()) {
            int square = path.back();
            path.pop_back();
            sum += gifts[square];
            for (int other : in[square]) {
                if (group[other] < 0) {
                    group[other] = id;
                    path.push_back(other);
                } else if (group[other] != id) {
                    before = max(before, best[group[other]]);
                }
            }
        }
        best.push_back(sum + before);
    }
    cout << *max_element(best.begin(), best.end()) << '\n';
}
