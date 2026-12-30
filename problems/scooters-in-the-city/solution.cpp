#include <bits/stdc++.h>
using namespace std;

int r, c, q;
long long blocks[1001][1001];
int counts[1001][1001];

long long corner(int row, int column) {
    long long sum = 0;
    for (int y = row; y; y &= y - 1) {
        for (int x = column; x; x &= x - 1) sum += blocks[y][x];
    }
    return sum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> r >> c >> q;
    while (q--) {
        int kind, y, x;
        cin >> kind >> y >> x;
        if (kind == 1) {
            int now;
            cin >> now;
            int more = now - counts[y][x];
            counts[y][x] = now;
            for (int row = y; row <= r; row += row & -row) {
                for (int column = x; column <= c; column += column & -column) blocks[row][column] += more;
            }
        } else {
            int bottom, right;
            cin >> bottom >> right;
            cout << corner(bottom, right) - corner(y - 1, right) - corner(bottom, x - 1) + corner(y - 1, x - 1) << '\n';
        }
    }
}
