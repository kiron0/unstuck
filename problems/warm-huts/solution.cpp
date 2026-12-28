#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> pipes(n + m);
    for (int i = 0; i < n; i++) {
        cin >> pipes[i][0];
        pipes[i][2] = i + 1;
    }
    for (int i = n; i < n + m; i++) cin >> pipes[i][1] >> pipes[i][2] >> pipes[i][0];
    sort(pipes.begin(), pipes.end());

    vector<int> leader(n + 1);
    iota(leader.begin(), leader.end(), 0);
    auto find = [&](int hut) {
        while (leader[hut] != hut) hut = leader[hut] = leader[leader[hut]];
        return hut;
    };

    long long total = 0;
    for (auto [price, a, b] : pipes) {
        a = find(a);
        b = find(b);
        if (a == b) continue;
        leader[a] = b;
        total += price;
    }

    cout << total << '\n';
}
