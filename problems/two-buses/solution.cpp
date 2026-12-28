#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<int>> quarrels(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        quarrels[a].push_back(b);
        quarrels[b].push_back(a);
    }

    vector<int> side(n + 1, -1);
    int old = 0;
    for (int first = 1; first <= n; first++) {
        if (side[first] >= 0) continue;
        side[first] = 0;
        int sides[2] = {0, 0};
        vector<int> group = {first};
        for (size_t i = 0; i < group.size(); i++) {
            int child = group[i];
            sides[side[child]]++;
            for (int other : quarrels[child]) {
                if (side[other] == side[child]) {
                    cout << -1 << '\n';
                    return 0;
                }
                if (side[other] >= 0) continue;
                side[other] = 1 - side[child];
                group.push_back(other);
            }
        }
        old += min(sides[0], sides[1]);
    }

    cout << old << '\n';
}
