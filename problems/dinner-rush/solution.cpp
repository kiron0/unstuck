#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<long long> times(n);
    for (auto &time : times) cin >> time;

    vector<vector<int>> after(n);
    vector<int> open(n);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        after[a - 1].push_back(b - 1);
        open[b - 1]++;
    }

    vector<long long> start(n);
    queue<int> free;
    for (int job = 0; job < n; job++) {
        if (open[job] == 0) free.push(job);
    }

    long long ready = 0;
    int done = 0;
    for (; !free.empty(); free.pop(), done++) {
        int job = free.front();
        long long end = start[job] + times[job];
        ready = max(ready, end);
        for (int next : after[job]) {
            start[next] = max(start[next], end);
            if (--open[next] == 0) free.push(next);
        }
    }

    cout << (done == n ? ready : -1) << '\n';
}
