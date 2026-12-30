#include <bits/stdc++.h>
using namespace std;

struct Tower {
    long long x, y;
    int quarter() const {
        if (x > 0 && y >= 0) return 0;
        if (x <= 0 && y > 0) return 1;
        return x < 0 ? 2 : 3;
    }
    bool operator<(const Tower& other) const {
        if (quarter() != other.quarter()) return quarter() < other.quarter();
        return x * other.y - y * other.x > 0;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<Tower> towers(n);
    for (auto& tower : towers) cin >> tower.x >> tower.y;
    sort(towers.begin(), towers.end());

    int best = 0;
    for (auto& start : towers) {
        Tower end{-start.y, start.x};
        auto first = lower_bound(towers.begin(), towers.end(), start);
        auto last = upper_bound(towers.begin(), towers.end(), end);
        int count = last - first;
        if (end.quarter() < start.quarter()) count += n;
        best = max(best, count);
    }
    cout << best << '\n';
}
