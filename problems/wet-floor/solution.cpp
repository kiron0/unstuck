#include <bits/stdc++.h>
using namespace std;

int rows, columns;
vector<string> room;
const int steps[4][2] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

bool dry(int r, int c) {
    return r >= 0 && r < rows && c >= 0 && c < columns && room[r][c] != '#';
}

bool lost(int r, int c) {
    if (!dry(r, c)) return false;
    int open = 0;
    for (const auto &[down, right] : steps) open += dry(r + down, c + right);
    return open < (room[r][c] == 'P' ? 1 : 2);
}

int mop(int r, int c, int left) {
    if (room[r][c] == 'P') return left == 0;
    char kind = room[r][c];
    room[r][c] = '#';

    int trapped = 0;
    for (const auto &[down, right] : steps) trapped += lost(r + down, c + right);
    int routes = 0;
    for (const auto &[down, right] : steps) {
        int nr = r + down, nc = c + right;
        if (dry(nr, nc) && trapped == lost(nr, nc)) routes += mop(nr, nc, left - 1);
    }
    room[r][c] = kind;
    return routes;
}

int main() {
    cin >> rows >> columns;
    room.resize(rows);
    int left = -1, startRow = 0, startColumn = 0;
    for (int r = 0; r < rows; r++) {
        cin >> room[r];
        for (int c = 0; c < columns; c++) {
            left += room[r][c] != '#';
            if (room[r][c] == 'D') startRow = r, startColumn = c;
        }
    }
    cout << mop(startRow, startColumn, left) << '\n';
}
