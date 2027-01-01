#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, limit;
    cin >> h >> w >> limit;
    vector<vector<int>> total(h + 1, vector<int>(w + 1));
    int best = 0;
    for (int r = 1; r <= h; r++) {
        for (int c = 1; c <= w; c++) {
            int ants;
            cin >> ants;
            total[r][c] = ants + total[r - 1][c] + total[r][c - 1] - total[r - 1][c - 1];
            int side = best + 1;
            if (r < side || c < side) continue;
            int inside = total[r][c] - total[r - side][c] - total[r][c - side] + total[r - side][c - side];
            if (inside <= limit) best = side;
        }
    }
    cout << best << "\n";
}
