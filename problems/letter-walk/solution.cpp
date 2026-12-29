#include <bits/stdc++.h>
using namespace std;

int n, m;
string word;
vector<string> board;

int trace(int row, int column, size_t at) {
    if (row < 0 || row >= n || column < 0 || column >= m || board[row][column] != word[at]) return 0;
    if (at == word.size() - 1) return 1;

    board[row][column] = '.';
    int ways = trace(row - 1, column, at + 1) + trace(row + 1, column, at + 1) +
               trace(row, column - 1, at + 1) + trace(row, column + 1, at + 1);
    board[row][column] = word[at];
    return ways;
}

int main() {
    cin >> n >> m >> word;
    board.resize(n);
    for (string& row : board) cin >> row;

    int total = 0;
    for (int row = 0; row < n; row++) {
        for (int column = 0; column < m; column++) total += trace(row, column, 0);
    }
    cout << total << '\n';
}
