#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> grid(n);
    for (string& row : grid) cin >> row;

    vector<int> partner(m, -1);
    vector<bool> asked;
    function<bool(int)> place = [&](int row) {
        for (int column = 0; column < m; column++) {
            if (grid[row][column] != '#' || asked[column]) continue;
            asked[column] = true;
            if (partner[column] >= 0 && !place(partner[column])) continue;
            partner[column] = row;
            return true;
        }
        return false;
    };

    int pipes = 0;
    for (int row = 0; row < n; row++) {
        asked.assign(m, false);
        if (place(row)) pipes++;
    }
    cout << pipes << '\n';
}
