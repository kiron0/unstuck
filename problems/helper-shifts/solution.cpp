#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> room(m);
    for (int &r : room) cin >> r;
    vector<vector<int>> wishes(n), groups(m);
    while (k--) {
        int helper, shift;
        cin >> helper >> shift;
        wishes[helper - 1].push_back(shift - 1);
    }

    vector<bool> asked;
    function<bool(int)> place = [&](int helper) {
        for (int shift : wishes[helper]) {
            if (asked[shift]) continue;
            asked[shift] = true;
            auto &group = groups[shift];
            if ((int)group.size() < room[shift]) {
                group.push_back(helper);
                return true;
            }
            for (int &other : group) {
                if (place(other)) {
                    other = helper;
                    return true;
                }
            }
        }
        return false;
    };

    int placed = 0;
    for (int helper = 0; helper < n; helper++) {
        asked.assign(m, false);
        placed += place(helper);
    }
    cout << placed << '\n';
}
