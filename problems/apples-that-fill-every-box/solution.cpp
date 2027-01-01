#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long size;
    cin >> n >> size;
    vector<pair<long long, int>> totals{{0, 0}};
    for (int i = 1; i <= n; i++) {
        long long apples;
        cin >> apples;
        totals.push_back({(totals.back().first + apples) % size, i});
    }
    long long extra = totals.back().first;
    if (extra == 0) {
        cout << 0 << '\n';
        return 0;
    }

    vector<pair<long long, int>> sorted = totals;
    sort(sorted.begin(), sorted.end());
    int shortest = n;
    for (auto [total, place] : totals) {
        long long wanted = (total - extra + size) % size;
        auto it = upper_bound(sorted.begin(), sorted.end(), make_pair(wanted, place));
        if (it != sorted.begin() && prev(it)->first == wanted) shortest = min(shortest, place - prev(it)->second);
    }
    cout << (shortest < n ? shortest : -1) << '\n';
}
