#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> near(n + 1);
    while (m--) {
        int a, b;
        cin >> a >> b;
        near[a].push_back(b);
        near[b].push_back(a);
    }
    int shortest = INT_MAX;
    for (int start = 1; start <= n; start++) {
        vector<int> steps(n + 1, -1), from(n + 1);
        queue<int> waiting;
        steps[start] = 0;
        waiting.push(start);
        while (!waiting.empty()) {
            int now = waiting.front();
            waiting.pop();
            for (int next : near[now]) {
                if (steps[next] < 0) {
                    steps[next] = steps[now] + 1;
                    from[next] = now;
                    waiting.push(next);
                } else if (next != from[now]) {
                    shortest = min(shortest, steps[now] + steps[next] + 1);
                }
            }
        }
    }
    cout << (shortest == INT_MAX ? -1 : shortest) << '\n';
}
