#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<array<int, 3>> shifts(n);
    vector<int> ends(n);
    for (int i = 0; i < n; i++) {
        int start, end;
        cin >> start >> end;
        shifts[i] = {-start, end, i};
        ends[i] = end;
    }
    sort(shifts.begin(), shifts.end());
    sort(ends.begin(), ends.end());

    vector<int> tree(n + 1), inside(n);
    for (auto [start, end, shift] : shifts) {
        int place = lower_bound(ends.begin(), ends.end(), end) - ends.begin() + 1;
        for (int at = place; at > 0; at -= at & -at) inside[shift] += tree[at];
        for (int at = place; at <= n; at += at & -at) tree[at]++;
    }

    for (int i = 0; i < n; i++) cout << inside[i] << (i + 1 < n ? ' ' : '\n');
}
