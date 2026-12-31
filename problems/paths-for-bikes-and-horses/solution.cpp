#include <bits/stdc++.h>
using namespace std;

struct Group {
    vector<int> leader;
    int parts;

    Group(int n) : leader(n + 1), parts(n) { iota(leader.begin(), leader.end(), 0); }

    int find(int hut) {
        while (leader[hut] != hut) hut = leader[hut] = leader[leader[hut]];
        return hut;
    }

    bool join(int a, int b) {
        a = find(a), b = find(b);
        if (a == b) return false;
        leader[a] = b;
        parts--;
        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> paths(4);
    for (int i = 0; i < m; i++) {
        int kind, a, b;
        cin >> kind >> a >> b;
        paths[kind].push_back({a, b});
    }

    int kept = 0;
    Group shared(n);
    for (auto [a, b] : paths[3]) kept += shared.join(a, b);
    bool possible = true;
    for (int kind : {1, 2}) {
        Group own = shared;
        for (auto [a, b] : paths[kind]) kept += own.join(a, b);
        if (own.parts > 1) possible = false;
    }
    cout << (possible ? m - kept : -1) << '\n';
}
