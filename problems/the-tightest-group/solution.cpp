#include <bits/stdc++.h>
using namespace std;

int n, m;
vector<vector<long long>> room;
vector<int> level, at;

bool reach() {
    level.assign(n + 2, -1);
    level[0] = 0;
    queue<int> open;
    open.push(0);
    while (!open.empty()) {
        int a = open.front();
        open.pop();
        for (int b = 0; b <= n + 1; b++) {
            if (room[a][b] > 0 && level[b] < 0) {
                level[b] = level[a] + 1;
                open.push(b);
            }
        }
    }
    return level[n + 1] >= 0;
}

long long send_flow(int a, long long amount) {
    if (a == n + 1) return amount;
    for (int &b = at[a]; b <= n + 1; b++) {
        if (room[a][b] <= 0 || level[b] != level[a] + 1) continue;
        long long sent = send_flow(b, min(amount, room[a][b]));
        if (sent == 0) continue;
        room[a][b] -= sent;
        room[b][a] += sent;
        return sent;
    }
    return 0;
}

int main() {
    cin >> n >> m;
    vector<pair<int, int>> friends(m);
    vector<int> degree(n + 1);
    for (auto &[a, b] : friends) {
        cin >> a >> b;
        degree[a]++;
        degree[b]++;
    }

    long long pairs = m, people = n;
    while (true) {
        room.assign(n + 2, vector<long long>(n + 2));
        const long long base = people * m;
        for (int i = 1; i <= n; i++) {
            room[0][i] = base;
            room[i][n + 1] = base + 2 * pairs - people * degree[i];
        }
        for (auto [a, b] : friends) room[a][b] = room[b][a] = people;
        long long total = 0;
        while (reach()) {
            at.assign(n + 2, 0);
            while (long long sent = send_flow(0, LLONG_MAX)) total += sent;
        }
        if (total == base * n) break;
        pairs = people = 0;
        for (auto [a, b] : friends) pairs += level[a] >= 0 && level[b] >= 0;
        for (int i = 1; i <= n; i++) people += level[i] >= 0;
    }
    long long shared = gcd(pairs, people);
    cout << pairs / shared << ' ' << people / shared << '\n';
}
