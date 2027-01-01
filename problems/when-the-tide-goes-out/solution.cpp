#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<vector<int>> dry(h, vector<int>(w)), times(h, vector<int>(w, -1));
    for (auto& row : dry) {
        for (int& second : row) cin >> second;
    }
    if (dry[0][1] > 1 && dry[1][0] > 1) {
        cout << "-1\n";
        return 0;
    }

    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> waiting;
    times[0][0] = 0;
    waiting.push({0, 0});
    while (!waiting.empty()) {
        auto [time, stone] = waiting.top();
        waiting.pop();
        int row = stone / w, column = stone % w;
        if (time > times[row][column]) continue;
        for (auto [down, right] : {pair{0, 1}, pair{1, 0}, pair{0, -1}, pair{-1, 0}}) {
            int r = row + down, c = column + right;
            if (r < 0 || c < 0 || r >= h || c >= w) continue;
            int arrival = time + 1;
            if (dry[r][c] > arrival) arrival = dry[r][c] + (dry[r][c] - arrival) % 2;
            if (times[r][c] >= 0 && times[r][c] <= arrival) continue;
            times[r][c] = arrival;
            waiting.push({arrival, r * w + c});
        }
    }
    cout << times[h - 1][w - 1] << "\n";
}
