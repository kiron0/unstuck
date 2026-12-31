#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<vector<pair<int, int>>> links(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b, colour;
        cin >> a >> b >> colour;
        links[a].push_back({b, colour});
        links[b].push_back({a, colour});
    }

    const int rows = 17;
    vector<vector<int>> above(rows, vector<int>(n + 1));
    vector<int> depth(n + 1), huts = {1};
    vector<array<int, 21>> counts(n + 1);
    huts.reserve(n);
    for (int i = 0; i < n; i++) {
        int hut = huts[i];
        for (auto [next, colour] : links[hut]) {
            if (next == above[0][hut]) continue;
            above[0][next] = hut;
            depth[next] = depth[hut] + 1;
            counts[next] = counts[hut];
            counts[next][colour]++;
            huts.push_back(next);
        }
    }
    for (int row = 1; row < rows; row++)
        for (int hut = 1; hut <= n; hut++) above[row][hut] = above[row - 1][above[row - 1][hut]];

    while (q--) {
        int a, b;
        cin >> a >> b;
        int x = a, y = b;
        if (depth[x] < depth[y]) swap(x, y);
        for (int row = 0; row < rows; row++)
            if ((depth[x] - depth[y]) >> row & 1) x = above[row][x];
        for (int row = rows - 1; row >= 0; row--)
            if (above[row][x] != above[row][y]) x = above[row][x], y = above[row][y];
        int top = x == y ? x : above[0][x];

        int most = 0;
        for (int colour = 1; colour <= 20; colour++)
            most = max(most, counts[a][colour] + counts[b][colour] - 2 * counts[top][colour]);
        cout << depth[a] + depth[b] - 2 * depth[top] - most << '\n';
    }
}
