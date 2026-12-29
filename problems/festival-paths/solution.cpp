#include <bits/stdc++.h>
using namespace std;

struct Edge {
    int target;
    long long room;
};

int main() {
    int n, m;
    cin >> n >> m;
    vector<Edge> edges;
    vector<vector<int>> leaving(2 * n + 1);
    auto connect = [&](int from, int to, long long limit) {
        leaving[from].push_back(edges.size());
        edges.push_back({to, limit});
        leaving[to].push_back(edges.size());
        edges.push_back({from, 0});
    };

    const long long endless = 1e15;
    for (int place = 2; place < n; place++) {
        int limit;
        cin >> limit;
        connect(place, place + n, limit);
    }
    while (m--) {
        int a, b;
        cin >> a >> b;
        connect(a + n, b, endless);
        connect(b + n, a, endless);
    }

    long long visitors = 0;
    while (true) {
        vector<int> used(2 * n + 1, -1);
        queue<int> doors({1 + n});
        while (!doors.empty()) {
            int door = doors.front();
            doors.pop();
            for (int id : leaving[door]) {
                auto [target, room] = edges[id];
                if (room == 0 || target == 1 + n || used[target] >= 0) continue;
                used[target] = id;
                doors.push(target);
            }
        }
        if (used[n] < 0) break;

        long long push = endless;
        for (int door = n; door != 1 + n; door = edges[used[door] ^ 1].target) push = min(push, edges[used[door]].room);
        for (int door = n; door != 1 + n; door = edges[used[door] ^ 1].target) {
            edges[used[door]].room -= push;
            edges[used[door] ^ 1].room += push;
        }
        visitors += push;
    }

    cout << visitors << '\n';
}
