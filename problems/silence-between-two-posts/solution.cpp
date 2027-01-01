#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int h, w;
    cin >> h >> w;
    int start = h + w, goal = start + 1, endless = h * w;
    vector<vector<int>> room(goal + 1, vector<int>(goal + 1));
    int row_a = 0, column_a = 0, row_b = 0, column_b = 0;
    for (int row = 0; row < h; row++) {
        string line;
        cin >> line;
        for (int column = 0; column < w; column++) {
            if (line[column] == '#') room[row][h + column] = room[h + column][row] = 1;
            if (line[column] == 'A') row_a = row, column_a = column;
            if (line[column] == 'B') row_b = row, column_b = column;
        }
    }
    if (row_a == row_b || column_a == column_b) {
        cout << -1 << "\n";
        return 0;
    }
    room[start][row_a] = room[start][h + column_a] = endless;
    room[row_b][goal] = room[h + column_b][goal] = endless;

    int ways = 0;
    while (true) {
        vector<int> from(goal + 1, -1), queue{start};
        from[start] = start;
        for (size_t i = 0; i < queue.size(); i++) {
            int point = queue[i];
            for (int next = 0; next <= goal; next++) {
                if (from[next] != -1 || room[point][next] == 0) continue;
                from[next] = point;
                queue.push_back(next);
            }
        }
        if (from[goal] == -1) break;
        for (int point = goal; point != start; point = from[point]) {
            room[from[point]][point]--;
            room[point][from[point]]++;
        }
        ways++;
    }
    cout << ways << "\n";
}
