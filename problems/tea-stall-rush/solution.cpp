#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, minutes;
    cin >> n >> minutes;

    vector<int> change(minutes + 2);
    for (int i = 0; i < n; i++) {
        int l, r;
        cin >> l >> r;
        change[l]++;
        change[r + 1]--;
    }

    int guests = 0, best = 0, when = 1;
    for (int t = 1; t <= minutes; t++) {
        guests += change[t];
        if (guests > best) {
            best = guests;
            when = t;
        }
    }

    cout << when << ' ' << best << '\n';
}
