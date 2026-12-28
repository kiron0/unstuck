#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> roads(n + 1);
    for (int road = 0; road < m; road++) {
        int a, b;
        cin >> a >> b;
        roads[a].push_back({b, road});
        roads[b].push_back({a, road});
    }

    vector<int> visit(n + 1), back(n + 1), arrived(n + 1, -1), path = {1};
    vector<size_t> done(n + 1);
    vector<long long> size(n + 1, 1);
    int visits = 1;
    visit[1] = back[1] = 1;
    long long worst = 0;

    while (!path.empty()) {
        int town = path.back();
        if (done[town] < roads[town].size()) {
            auto [next, road] = roads[town][done[town]++];
            if (road == arrived[town]) continue;
            if (visit[next]) {
                back[town] = min(back[town], visit[next]);
            } else {
                arrived[next] = road;
                visit[next] = back[next] = ++visits;
                path.push_back(next);
            }
            continue;
        }
        path.pop_back();
        if (path.empty()) break;
        int parent = path.back();
        size[parent] += size[town];
        back[parent] = min(back[parent], back[town]);
        if (back[town] > visit[parent]) worst = max(worst, size[town] * (n - size[town]));
    }

    cout << worst << '\n';
}
