#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, start;
    cin >> n >> m >> start;
    vector<vector<pair<int, long long>>> links(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        long long length;
        cin >> a >> b >> length;
        links[a].push_back({b, length});
        links[b].push_back({a, length});
    }

    vector<long long> distances(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> waiting;
    distances[start] = 0;
    waiting.push({0, start});
    while (!waiting.empty()) {
        auto [distance, town] = waiting.top();
        waiting.pop();
        if (distance > distances[town]) continue;
        for (auto [next, length] : links[town]) {
            long long total = distance + length;
            if (distances[next] >= 0 && distances[next] <= total) continue;
            distances[next] = total;
            waiting.push({total, next});
        }
    }

    long long sum = 0;
    for (int town = 1; town <= n; town++) {
        if (town == start) continue;
        long long best = -1;
        for (auto [other, length] : links[town]) {
            if (distances[other] + length != distances[town]) continue;
            if (best < 0 || length < best) best = length;
        }
        sum += best;
    }
    cout << sum << "\n";
}
