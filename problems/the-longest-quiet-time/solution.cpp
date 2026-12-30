#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> changes;
    while (n--) {
        int from, to;
        cin >> from >> to;
        changes.push_back({from, -1});
        changes.push_back({to, 1});
    }
    sort(changes.begin(), changes.end());
    int running = 0, before = changes[0].first, loud = 0, quiet = 0;
    for (auto [minute, change] : changes) {
        if (running) loud += minute - before;
        else quiet = max(quiet, minute - before);
        running -= change;
        before = minute;
    }
    cout << loud << ' ' << quiet << '\n';
}
