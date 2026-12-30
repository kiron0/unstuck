#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> from(n + 1);
    vector<int> goal(2 * m);
    vector<char> open(2 * m), seen(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        from[a].push_back(2 * i);
        from[b].push_back(2 * i + 1);
        goal[2 * i] = b;
        goal[2 * i + 1] = a;
        open[2 * i] = 1;
    }
    function<bool(int)> ride = [&](int castle) {
        if (castle == n) return true;
        seen[castle] = 1;
        for (int road : from[castle]) {
            if (!open[road] || seen[goal[road]] || !ride(goal[road])) continue;
            open[road] = 0;
            open[road ^ 1] = 1;
            return true;
        }
        return false;
    };
    int messengers = 0;
    while (ride(1)) {
        messengers++;
        fill(seen.begin(), seen.end(), 0);
    }
    cout << messengers << '\n';
}
