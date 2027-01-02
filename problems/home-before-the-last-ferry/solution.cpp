#include <functional>
#include <iostream>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n, m, limit;
    cin >> n >> m >> limit;
    vector<int> fees(n + 1);
    for (int i = 1; i <= n; i++) cin >> fees[i];
    vector<vector<pair<int, int>>> from(n + 1);
    while (m--) {
        int a, b, minutes;
        cin >> a >> b >> minutes;
        from[a].push_back({b, minutes});
        from[b].push_back({a, minutes});
    }
    vector<int> fastest(n + 1, limit + 1);
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<>> waiting;
    waiting.push({fees[1], 0, 1});
    int answer = -1;
    while (!waiting.empty()) {
        auto [paid, minute, town] = waiting.top();
        waiting.pop();
        if (minute >= fastest[town]) continue;
        fastest[town] = minute;
        if (town == n) {
            answer = paid;
            break;
        }
        for (auto [next, minutes] : from[town])
            if (minute + minutes < fastest[next]) waiting.push({paid + fees[next], minute + minutes, next});
    }
    cout << answer << "\n";
}
