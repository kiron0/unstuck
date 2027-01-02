#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Link {
    int to, room;
};

vector<Link> links;
vector<vector<int>> from;
vector<int> level;
vector<size_t> next_link;

void connect(int a, int b, int room) {
    from[a].push_back(int(links.size()));
    links.push_back({b, room});
    from[b].push_back(int(links.size()));
    links.push_back({a, 0});
}

int send(int point, int sink, int amount) {
    if (point == sink) return amount;
    for (size_t& i = next_link[point]; i < from[point].size(); i++) {
        int link = from[point][i];
        auto [to, room] = links[link];
        if (room == 0 || level[to] != level[point] + 1) continue;
        int moved = send(to, sink, min(amount, room));
        if (moved > 0) {
            links[link].room -= moved;
            links[link ^ 1].room += moved;
            return moved;
        }
    }
    return 0;
}

int main() {
    int n, m, people, limit;
    cin >> n >> m >> people >> limit;
    from.resize(n * (limit + 1));
    for (int hour = 0; hour < limit; hour++)
        for (int place = 0; place < n; place++) connect(hour * n + place, (hour + 1) * n + place, people);
    while (m--) {
        int a, b, per_hour, hours;
        cin >> a >> b >> per_hour >> hours;
        for (int hour = 0; hour + hours <= limit; hour++) connect(hour * n + a - 1, (hour + hours) * n + b - 1, per_hour);
    }
    const int sink = int(from.size()) - 1;
    int safe = 0;
    while (true) {
        level.assign(from.size(), -1);
        level[0] = 0;
        queue<int> waiting;
        waiting.push(0);
        while (!waiting.empty()) {
            int point = waiting.front();
            waiting.pop();
            for (int link : from[point]) {
                if (links[link].room > 0 && level[links[link].to] < 0) {
                    level[links[link].to] = level[point] + 1;
                    waiting.push(links[link].to);
                }
            }
        }
        if (level[sink] < 0 || safe == people) break;
        next_link.assign(from.size(), 0);
        while (int moved = send(0, sink, people - safe)) safe += moved;
    }
    cout << safe << "\n";
}
