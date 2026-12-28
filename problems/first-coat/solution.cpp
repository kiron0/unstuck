#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> next(n + 2), painter(n + 2);
    iota(next.begin(), next.end(), 0);
    auto find = [&](int board) {
        while (next[board] != board) {
            next[board] = next[next[board]];
            board = next[board];
        }
        return board;
    };

    for (int i = 1; i <= q; i++) {
        int from, to;
        cin >> from >> to;
        for (int board = find(from); board <= to; board = find(board + 1)) {
            painter[board] = i;
            next[board] = board + 1;
        }
    }

    for (int board = 1; board <= n; board++) cout << painter[board] << (board < n ? ' ' : '\n');
}
