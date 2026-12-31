#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> near(n);
    while (m--) {
        int a, b;
        cin >> a >> b;
        near[a - 1].push_back(b - 1);
        near[b - 1].push_back(a - 1);
    }

    int all = (1 << n) - 1;
    vector<vector<int>> steps(all + 1, vector<int>(n, -1));
    queue<pair<int, int>> waiting;
    for (int room = 0; room < n; room++) {
        steps[1 << room][room] = 0;
        waiting.push({1 << room, room});
    }
    while (waiting.front().first != all) {
        auto [dark, place] = waiting.front();
        waiting.pop();
        for (int room : near[place]) {
            int next = dark | 1 << room;
            if (steps[next][room] >= 0) continue;
            steps[next][room] = steps[dark][place] + 1;
            waiting.push({next, room});
        }
    }
    cout << steps[all][waiting.front().second] << '\n';
}
