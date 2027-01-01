#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> first(n), second(m), heights;
    for (int &height : first) cin >> height;
    for (int &height : second) cin >> height;
    heights = second;
    sort(heights.begin(), heights.end());
    heights.erase(unique(heights.begin(), heights.end()), heights.end());

    map<int, vector<int>> places;
    for (int j = m - 1; j >= 0; j--) places[second[j]].push_back(j);
    map<int, vector<int>> mine;
    for (int i = n - 1; i >= 0; i--) mine[first[i]].push_back(i);

    vector<vector<short>> tree(n + 1, vector<short>(m + 1));
    short answer = 0;
    for (int height : heights) {
        vector<tuple<int, int, short>> found;
        for (int i : mine[height]) {
            for (int j : places[height]) {
                short best = 0;
                for (int a = i; a > 0; a -= a & -a) {
                    for (int b = j; b > 0; b -= b & -b) best = max(best, tree[a][b]);
                }
                found.push_back({i + 1, j + 1, static_cast<short>(best + 1)});
                answer = max(answer, static_cast<short>(best + 1));
            }
        }
        for (auto [i, j, value] : found) {
            for (int a = i; a <= n; a += a & -a) {
                for (int b = j; b <= m; b += b & -b) tree[a][b] = max(tree[a][b], value);
            }
        }
    }
    cout << answer << '\n';
}
