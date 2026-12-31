#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> minutes(n + 1);
    vector<pair<int, long long>> open;
    while (m--) {
        long long time;
        int job;
        cin >> time >> job;
        if (job > 0) {
            open.push_back({job, time});
            continue;
        }
        auto [done, start] = open.back();
        open.pop_back();
        minutes[done] += time - start;
        if (!open.empty()) minutes[open.back().first] -= time - start;
    }
    for (int job = 1; job <= n; job++) cout << minutes[job] << (job < n ? ' ' : '\n');
}
