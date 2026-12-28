#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> sales(n), total(n + 1);
    for (int& value : sales) cin >> value;

    auto works = [&](int guess) {
        int lowest = n;
        for (int day = 1; day <= n; day++) {
            total[day] = total[day - 1] + (sales[day - 1] >= guess ? 1 : -1);
            if (day < k) continue;
            lowest = min(lowest, total[day - k]);
            if (total[day] > lowest) return true;
        }
        return false;
    };

    vector<int> sorted = sales;
    sort(sorted.begin(), sorted.end());
    int good = 0, bad = n;
    while (bad - good > 1) {
        int middle = (good + bad) / 2;
        if (works(sorted[middle])) good = middle;
        else bad = middle;
    }

    cout << sorted[good] << '\n';
}
