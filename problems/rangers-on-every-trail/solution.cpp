#include <bits/stdc++.h>
using namespace std;

struct Network {
    vector<vector<int>> from;
    vector<int> goal, room, level;
    vector<size_t> next;

    explicit Network(int n) : from(n), level(n), next(n) {}

    void join(int a, int b, int size) {
        from[a].push_back(int(goal.size()));
        goal.push_back(b);
        room.push_back(size);
        from[b].push_back(int(goal.size()));
        goal.push_back(a);
        room.push_back(0);
    }

    int push(int place, int end, int size) {
        if (place == end) return size;
        for (size_t &i = next[place]; i < from[place].size(); i++) {
            int way = from[place][i];
            if (!room[way] || level[goal[way]] != level[place] + 1) continue;
            int sent = push(goal[way], end, min(size, room[way]));
            if (!sent) continue;
            room[way] -= sent;
            room[way ^ 1] += sent;
            return sent;
        }
        return 0;
    }

    int send(int start, int end) {
        int total = 0;
        while (true) {
            fill(level.begin(), level.end(), -1);
            level[start] = 0;
            queue<int> waiting;
            waiting.push(start);
            while (!waiting.empty()) {
                int place = waiting.front();
                waiting.pop();
                for (int way : from[place]) {
                    if (!room[way] || level[goal[way]] >= 0) continue;
                    level[goal[way]] = level[place] + 1;
                    waiting.push(goal[way]);
                }
            }
            if (level[end] < 0) return total;
            fill(next.begin(), next.end(), 0);
            while (int sent = push(start, end, INT_MAX)) total += sent;
        }
    }
};

int main() {
    int n, m;
    cin >> n >> m;
    Network network(n + 2);
    vector<int> extra(n + 1);
    while (m--) {
        int a, b, least, most;
        cin >> a >> b >> least >> most;
        network.join(a, b, most - least);
        extra[a] -= least;
        extra[b] += least;
    }
    int wanted = 0;
    for (int place = 1; place <= n; place++) {
        if (extra[place] > 0) network.join(0, place, extra[place]);
        if (extra[place] < 0) network.join(place, n + 1, -extra[place]);
        wanted += max(0, extra[place]);
    }
    int back = int(network.goal.size());
    network.join(n, 1, 1000000000);
    if (network.send(0, n + 1) < wanted) {
        cout << -1 << '\n';
        return 0;
    }
    int rangers = network.room[back + 1];
    network.room[back] = network.room[back + 1] = 0;
    cout << rangers - network.send(n, 1) << '\n';
}
