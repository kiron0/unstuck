#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> target;
    vector<long long> room;
    vector<vector<int>> leaving(n + 1);
    for (int i = 0; i < m; i++) {
        int from, to, price;
        cin >> from >> to >> price;
        leaving[from].push_back(target.size());
        target.push_back(to);
        room.push_back(price);
        leaving[to].push_back(target.size());
        target.push_back(from);
        room.push_back(0);
    }

    long long price = 0;
    while (true) {
        vector<int> used(n + 1, -1);
        queue<int> places;
        places.push(1);
        while (!places.empty()) {
            int place = places.front();
            places.pop();
            for (int edge : leaving[place]) {
                int next = target[edge];
                if (room[edge] == 0 || next == 1 || used[next] >= 0) continue;
                used[next] = edge;
                places.push(next);
            }
        }
        if (used[n] < 0) break;

        long long push = LLONG_MAX;
        for (int place = n; place != 1; place = target[used[place] ^ 1]) push = min(push, room[used[place]]);
        for (int place = n; place != 1; place = target[used[place] ^ 1]) {
            room[used[place]] -= push;
            room[used[place] ^ 1] += push;
        }
        price += push;
    }

    cout << price << '\n';
}
