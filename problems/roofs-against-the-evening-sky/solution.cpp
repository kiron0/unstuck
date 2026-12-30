#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> events;
    for (int i = 0; i < n; i++) {
        int left, right, height;
        cin >> left >> right >> height;
        events.push_back({left, height, 1});
        events.push_back({right, height, -1});
    }
    sort(events.begin(), events.end());
    multiset<int> open{0};
    vector<pair<int, int>> changes;
    int height = 0;
    for (size_t i = 0; i < events.size();) {
        int place = events[i][0];
        for (; i < events.size() && events[i][0] == place; i++) {
            if (events[i][2] == 1) open.insert(events[i][1]);
            else open.erase(open.find(events[i][1]));
        }
        if (*open.rbegin() == height) continue;
        height = *open.rbegin();
        changes.push_back({place, height});
    }
    cout << changes.size() << '\n';
    for (const auto &[place, now] : changes) cout << place << ' ' << now << '\n';
}
