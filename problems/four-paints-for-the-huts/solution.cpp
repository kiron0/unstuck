#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> earlier(n + 1);
    while (m--) {
        int a, b;
        cin >> a >> b;
        earlier[max(a, b)].push_back(min(a, b));
    }

    vector<int> colours(n + 1);
    for (int hut = 1; hut <= n; hut++) {
        array<bool, 6> taken{};
        for (int other : earlier[hut]) taken[colours[other]] = true;
        colours[hut] = 1;
        while (taken[colours[hut]]) colours[hut]++;
        cout << colours[hut] << (hut < n ? ' ' : '\n');
    }
}
