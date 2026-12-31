#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, start, goal;
    cin >> n >> m >> start >> goal;
    vector<vector<int>> lines(m), linesAt(n + 1);
    for (int line = 0; line < m; line++) {
        int c;
        cin >> c;
        lines[line].resize(c);
        for (int &stop : lines[line]) {
            cin >> stop;
            linesAt[stop].push_back(line);
        }
    }

    vector<int> tickets(n + 1, -1);
    vector<bool> used(m);
    queue<int> waiting;
    tickets[start] = 0;
    waiting.push(start);
    while (!waiting.empty()) {
        int stop = waiting.front();
        waiting.pop();
        for (int line : linesAt[stop]) {
            if (used[line]) continue;
            used[line] = true;
            for (int next : lines[line]) {
                if (tickets[next] >= 0) continue;
                tickets[next] = tickets[stop] + 1;
                waiting.push(next);
            }
        }
    }
    cout << tickets[goal] << '\n';
}
