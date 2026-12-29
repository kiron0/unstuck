#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    mt19937_64 random(chrono::steady_clock::now().time_since_epoch().count());
    unordered_map<int, unsigned long long> marks;
    vector<vector<unsigned long long>> sums(2, vector<unsigned long long>(n + 1));
    for (auto& list : sums) {
        unordered_set<int> used;
        for (int i = 1; i <= n; i++) {
            int spice;
            cin >> spice;
            if (!marks.count(spice)) marks[spice] = random();
            list[i] = list[i - 1];
            if (used.insert(spice).second) list[i] += marks[spice];
        }
    }

    while (q--) {
        int x, y;
        cin >> x >> y;
        cout << (sums[0][x] == sums[1][y] ? "Yes" : "No") << '\n';
    }
}
