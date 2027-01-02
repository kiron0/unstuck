#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    priority_queue<int, vector<int>, greater<>> line;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> away;
    for (int guest = 1; guest <= n; guest++) line.push(guest);
    vector<long long> eaten(n + 1);
    while (m--) {
        long long time, dumplings, pause;
        cin >> time >> dumplings >> pause;
        while (!away.empty() && away.top().first <= time) {
            line.push(away.top().second);
            away.pop();
        }
        if (line.empty()) continue;
        int guest = line.top();
        line.pop();
        eaten[guest] += dumplings;
        away.push({time + pause, guest});
    }
    for (int guest = 1; guest <= n; guest++) cout << eaten[guest] << "\n";
}
