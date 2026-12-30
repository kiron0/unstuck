#include <bits/stdc++.h>
using namespace std;

const int FAR = 1500000000;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    vector<vector<pair<int, int>>> from(n + 1);
    for (auto &[a, b, minutes] : roads) {
        cin >> a >> b >> minutes;
        from[a].push_back({b, minutes});
        from[b].push_back({a, minutes});
    }

    auto search = [&](int start) {
        vector<int> best(n + 1, FAR);
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap;
        best[start] = 0;
        heap.push({0, start});
        while (!heap.empty()) {
            auto [time, place] = heap.top();
            heap.pop();
            if (time > best[place]) continue;
            for (const auto &[next, minutes] : from[place]) {
                if (time + minutes >= best[next]) continue;
                best[next] = time + minutes;
                heap.push({best[next], next});
            }
        }
        return best;
    };

    vector<int> before = search(1), after = search(n);
    vector<array<int, 3>> slots;
    for (int road = 0; road < m; road++) {
        const auto &[a, b, minutes] = roads[road];
        long long fastest = min(0LL + before[a] + after[b], 0LL + before[b] + after[a]) + minutes;
        if (fastest > before[n]) continue;
        int start = min(before[a], before[b]);
        slots.push_back({start, start + minutes, road});
    }
    sort(slots.begin(), slots.end());

    vector<string> answers(m, "never");
    int latest = 0;
    for (size_t i = 0; i < slots.size(); i++) {
        int next = i + 1 < slots.size() ? slots[i + 1][0] : INT_MAX;
        answers[slots[i][2]] = latest <= slots[i][0] && slots[i][1] <= next ? "always" : "sometimes";
        latest = max(latest, slots[i][1]);
    }
    for (const string &answer : answers) cout << answer << '\n';
}
