#include <bits/stdc++.h>
using namespace std;

const long long FREE = 1e15;

vector<vector<int>> leaving;
vector<int> target;
vector<long long> room;

void connect(int from, int to, long long limit) {
    leaving[from].push_back(target.size());
    leaving[to].push_back(target.size() + 1);
    target.insert(target.end(), {to, from});
    room.insert(room.end(), {limit, 0});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    int goal = n + m + 1;
    leaving.resize(goal + 1);
    for (int tool = 1; tool <= m; tool++) {
        long long price;
        cin >> price;
        connect(n + tool, goal, price);
    }
    long long profit = 0;
    for (int job = 1; job <= n; job++) {
        long long pay;
        int amount;
        cin >> pay >> amount;
        profit += pay;
        connect(0, job, pay);
        while (amount--) {
            int tool;
            cin >> tool;
            connect(job, n + tool, FREE);
        }
    }

    while (true) {
        vector<int> used(goal + 1, -1);
        queue<int> waiting;
        waiting.push(0);
        while (!waiting.empty() && used[goal] < 0) {
            int place = waiting.front();
            waiting.pop();
            for (int edge : leaving[place]) {
                int next = target[edge];
                if (!room[edge] || !next || used[next] >= 0) continue;
                used[next] = edge;
                waiting.push(next);
            }
        }
        if (used[goal] < 0) break;
        long long push = FREE;
        for (int place = goal; place; place = target[used[place] ^ 1]) push = min(push, room[used[place]]);
        for (int place = goal; place; place = target[used[place] ^ 1]) {
            room[used[place]] -= push;
            room[used[place] ^ 1] += push;
        }
        profit -= push;
    }
    cout << profit << '\n';
}
