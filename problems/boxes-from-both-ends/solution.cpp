#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> boxes(n);
    for (auto &value : boxes) cin >> value;

    long long total = accumulate(boxes.end() - k, boxes.end(), 0LL);
    long long best = total;
    int fromLeft = 0;
    for (int left = 1; left <= k; left++) {
        total += boxes[left - 1] - boxes[n - k + left - 1];
        if (total > best) {
            best = total;
            fromLeft = left;
        }
    }
    cout << best << ' ' << fromLeft << '\n';
}
