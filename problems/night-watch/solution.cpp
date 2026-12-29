#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<int>> leaving(n + 1);
    vector<int> extra(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        leaving[a].push_back(b);
        extra[a]++;
        extra[b]--;
    }
    for (auto& rooms : leaving) sort(rooms.rbegin(), rooms.rend());

    int uneven = 0;
    for (int value : extra) uneven += abs(value);
    if (extra[1] > 1 || uneven != 2 * extra[1]) {
        cout << "-1\n";
        return 0;
    }

    vector<int> route, stack = {1};
    while (!stack.empty()) {
        int room = stack.back();
        if (leaving[room].empty()) {
            route.push_back(room);
            stack.pop_back();
        } else {
            stack.push_back(leaving[room].back());
            leaving[room].pop_back();
        }
    }
    if ((int)route.size() <= m) {
        cout << "-1\n";
        return 0;
    }

    for (int i = m; i >= 0; i--) cout << route[i] << (i ? ' ' : '\n');
}
