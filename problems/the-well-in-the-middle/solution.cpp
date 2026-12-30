#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> near(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        near[a].push_back(b);
        near[b].push_back(a);
    }
    vector<int> from(n + 1), away(n + 1);
    auto farthest = [&](int start) {
        vector<int> order{start};
        from[start] = 0;
        away[start] = 0;
        for (size_t i = 0; i < order.size(); i++) {
            int hut = order[i];
            for (int next : near[hut]) {
                if (next == from[hut]) continue;
                from[next] = hut;
                away[next] = away[hut] + 1;
                order.push_back(next);
            }
        }
        return order.back();
    };
    int hut = farthest(farthest(1));
    int length = away[hut];
    for (int i = 0; i < length / 2; i++) hut = from[hut];
    cout << (length + 1) / 2 << '\n';
    if (length % 2) {
        cout << min(hut, from[hut]) << ' ' << max(hut, from[hut]) << '\n';
    } else {
        cout << hut << '\n';
    }
}
