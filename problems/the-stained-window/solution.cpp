#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> rows(r);
    for (string& row : rows) cin >> row;

    auto halfAt = [&](int row, int column, int side) {
        char sign = rows[row][column];
        if (sign == '.' || side == 0) return 0;
        if (side == 2) return 1;
        return (side == 1) == (sign == '/') ? 1 : 0;
    };
    const int down[] = {-1, 0, 1, 0}, right[] = {0, 1, 0, -1};

    vector<array<char, 2>> seen(r * c, {0, 0});
    int pieces = 0, largest = 0;
    for (int start = 0; start < 2 * r * c; start++) {
        int square = start / 2, part = start % 2;
        if (seen[square][part] || (part && rows[square / c][square % c] == '.')) continue;
        seen[square][part] = 1;
        vector<int> open = {start};
        int area = 0;
        while (!open.empty()) {
            int half = open.back();
            open.pop_back();
            int row = half / 2 / c, column = half / 2 % c;
            area += rows[row][column] == '.' ? 2 : 1;
            for (int side = 0; side < 4; side++) {
                if (halfAt(row, column, side) != half % 2) continue;
                int y = row + down[side], x = column + right[side];
                if (y < 0 || x < 0 || y == r || x == c) continue;
                int next = halfAt(y, x, (side + 2) % 4);
                if (seen[y * c + x][next]) continue;
                seen[y * c + x][next] = 1;
                open.push_back(2 * (y * c + x) + next);
            }
        }
        pieces++;
        largest = max(largest, area);
    }
    cout << pieces << ' ' << largest << '\n';
}
