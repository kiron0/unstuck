#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<array<int, 3>> bands(n);
    for (int i = 0; i < n; i++) {
        cin >> bands[i][0] >> bands[i][2];
        bands[i][1] = i;
    }
    sort(bands.begin(), bands.end());

    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> busy;
    priority_queue<int, vector<int>, greater<>> open;
    vector<int> room(n);
    int rooms = 0;
    for (auto [from, band, to] : bands) {
        while (!busy.empty() && busy.top().first < from) {
            open.push(busy.top().second);
            busy.pop();
        }
        if (open.empty()) {
            room[band] = ++rooms;
        } else {
            room[band] = open.top();
            open.pop();
        }
        busy.push({to, room[band]});
    }

    for (int i = 0; i < n; i++) cout << room[i] << (i + 1 < n ? ' ' : '\n');
}
