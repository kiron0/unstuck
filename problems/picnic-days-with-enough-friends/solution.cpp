#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int days = 200000;
    int n, k, q;
    cin >> n >> k >> q;
    vector<int> change(days + 2), good(days + 1);
    while (n--) {
        int from, to;
        cin >> from >> to;
        change[from]++;
        change[to + 1]--;
    }
    partial_sum(change.begin(), change.end(), change.begin());
    for (int day = 1; day <= days; day++) good[day] = good[day - 1] + (change[day] >= k);
    while (q--) {
        int from, to;
        cin >> from >> to;
        cout << good[to] - good[from - 1] << '\n';
    }
}
