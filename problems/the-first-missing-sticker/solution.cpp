#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> stickers(n + 1), answers(q);
    for (int i = 1; i <= n; i++) cin >> stickers[i];
    vector<vector<pair<int, int>>> ends(n + 1);
    for (int i = 0; i < q; i++) {
        int from, to;
        cin >> from >> to;
        ends[to].push_back({from, i});
    }
    int size = 1;
    while (size < n + 2) size *= 2;
    vector<int> last(2 * size_t(size));
    for (int place = 1; place <= n; place++) {
        if (stickers[place] <= n) {
            int node = size + stickers[place] - 1;
            last[node] = place;
            while (node /= 2) last[node] = min(last[2 * node], last[2 * node + 1]);
        }
        for (const auto &[from, i] : ends[place]) {
            int node = 1;
            while (node < size) node = 2 * node + (last[2 * node] >= from);
            answers[i] = node - size + 1;
        }
    }
    for (int answer : answers) cout << answer << '\n';
}
