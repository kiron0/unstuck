#include <bits/stdc++.h>
using namespace std;

const int MOD = 1'000'000'007;
int columns;
string row;
vector<int> ways, following;

void fill_row(int column, int border, int below, int count) {
    if (column == columns) {
        following[below] = (following[below] + count) % MOD;
        return;
    }
    bool covered = border >> column & 1;
    if (row[column] == '#') {
        if (!covered) fill_row(column + 1, border, below, count);
        return;
    }
    if (covered) {
        fill_row(column + 1, border, below, count);
        return;
    }
    fill_row(column + 1, border, below | 1 << column, count);
    if (column + 1 < columns && row[column + 1] == '.' && !(border >> (column + 1) & 1)) {
        fill_row(column + 2, border, below, count);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows;
    cin >> rows >> columns;
    ways.assign(1 << columns, 0);
    ways[0] = 1;
    while (rows--) {
        cin >> row;
        following.assign(1 << columns, 0);
        for (int border = 0; border < 1 << columns; border++) {
            if (ways[border]) fill_row(0, border, 0, ways[border]);
        }
        swap(ways, following);
    }
    cout << ways[0] << '\n';
}
