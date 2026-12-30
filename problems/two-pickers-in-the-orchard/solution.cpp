#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<int> trees(c);
    for (int &tree : trees) cin >> tree;
    const int never = -1000000000;
    vector<vector<int>> best(c + 2, vector<int>(c + 2, never));
    best[1][c] = trees[0] + trees[c - 1];
    while (--r) {
        for (int &tree : trees) cin >> tree;
        vector<vector<int>> next(c + 2, vector<int>(c + 2, never));
        for (int a = 1; a <= c; a++) {
            for (int b = 1; b <= c; b++) {
                int most = never;
                for (int i = a - 1; i <= a + 1; i++) most = max(most, *max_element(&best[i][b - 1], &best[i][b - 1] + 3));
                if (most >= 0) next[a][b] = most + trees[a - 1] + (a == b ? 0 : trees[b - 1]);
            }
        }
        swap(best, next);
    }
    int answer = 0;
    for (const auto &row : best) answer = max(answer, *max_element(row.begin(), row.end()));
    cout << answer << '\n';
}
