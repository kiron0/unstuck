#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<vector<int>> tunnels(n);
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        tunnels[a - 1].push_back(b - 1);
        tunnels[b - 1].push_back(a - 1);
    }

    vector<int> above(n, -1), order = {0};
    for (int i = 0; i < n; i++) {
        int room = order[i];
        for (int next : tunnels[room]) {
            if (next == above[room]) continue;
            above[next] = room;
            order.push_back(next);
        }
    }

    vector<vector<int>> reach(n, vector<int>(k + 1));
    for (auto &counts : reach) counts[0] = 1;

    long long pairs = 0;
    for (int i = n - 1; i > 0; i--) {
        const auto &below = reach[order[i]];
        auto &upper = reach[above[order[i]]];
        for (int d = 0; d < k; d++) pairs += 1LL * below[d] * upper[k - 1 - d];
        for (int d = 0; d < k; d++) upper[d + 1] += below[d];
    }

    cout << pairs << '\n';
}
