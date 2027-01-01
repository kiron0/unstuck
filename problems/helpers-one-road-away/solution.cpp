#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

const int NO_LIMIT = 1000000;

int main() {
    int n, m;
    cin >> n >> m;
    int sink = 2 * n + 1;
    vector<vector<int>> room(sink + 1, vector<int>(sink + 1));
    for (int i = 1; i <= n; i++) {
        cin >> room[0][i];
        room[i][n + i] = NO_LIMIT;
    }
    for (int i = 1; i <= n; i++) cin >> room[n + i][sink];
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        room[a][n + b] = room[b][n + a] = NO_LIMIT;
    }

    int filled = 0;
    while (true) {
        vector<int> from(sink + 1, -1), waiting = {0};
        from[0] = 0;
        for (size_t i = 0; i < waiting.size(); i++) {
            int place = waiting[i];
            for (int next = 1; next <= sink; next++) {
                if (from[next] >= 0 || room[place][next] == 0) continue;
                from[next] = place;
                waiting.push_back(next);
            }
        }
        if (from[sink] < 0) break;
        int amount = NO_LIMIT;
        for (int place = sink; place != 0; place = from[place]) {
            amount = min(amount, room[from[place]][place]);
        }
        for (int place = sink; place != 0; place = from[place]) {
            room[from[place]][place] -= amount;
            room[place][from[place]] += amount;
        }
        filled += amount;
    }
    cout << filled << "\n";
}
