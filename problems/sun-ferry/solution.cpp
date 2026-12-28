#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> gain(n), need(n);
    for (int& value : gain) cin >> value;
    for (int& value : need) cin >> value;

    int start = 1;
    long long charge = 0, total = 0;
    for (int i = 0; i < n; i++) {
        total += gain[i] - need[i];
        charge += gain[i] - need[i];
        if (charge < 0) {
            start = i + 2;
            charge = 0;
        }
    }

    cout << (total < 0 ? -1 : start) << '\n';
}
