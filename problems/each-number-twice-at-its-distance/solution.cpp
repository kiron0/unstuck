#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> numbers(n);
    for (int &number : numbers) cin >> number;
    sort(numbers.rbegin(), numbers.rend());

    const int full = (1 << 2 * n) - 1;
    set<pair<int, int>> failed;
    vector<int> row(2 * n);
    function<bool(int, int)> fill_row = [&](int taken, int used) {
        if (taken == full) return true;
        if (failed.count({taken, used})) return false;
        int at = 0;
        while (taken >> at & 1) at++;
        for (int i = 0; i < n; i++) {
            int partner = at + numbers[i];
            if (used >> i & 1 || partner >= 2 * n || taken >> partner & 1) continue;
            row[at] = row[partner] = numbers[i];
            if (fill_row(taken | 1 << at | 1 << partner, used | 1 << i)) return true;
        }
        failed.insert({taken, used});
        return false;
    };

    if (!fill_row(0, 0)) {
        cout << -1 << '\n';
        return 0;
    }
    for (int i = 0; i < 2 * n; i++) cout << row[i] << (i + 1 < 2 * n ? ' ' : '\n');
}
