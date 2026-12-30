#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> sums(n), gaps(n);
    for (int i = 0; i < n; i++) {
        int x, y;
        cin >> x >> y;
        sums[i] = x + y;
        gaps[i] = x - y;
    }
    int lowSum = *min_element(sums.begin(), sums.end());
    int highSum = *max_element(sums.begin(), sums.end());
    int lowGap = *min_element(gaps.begin(), gaps.end());
    int highGap = *max_element(gaps.begin(), gaps.end());
    int host = 0, best = INT_MAX;
    for (int i = 0; i < n; i++) {
        int walk = max({highSum - sums[i], sums[i] - lowSum, highGap - gaps[i], gaps[i] - lowGap});
        if (walk < best) {
            best = walk;
            host = i + 1;
        }
    }
    cout << host << ' ' << best << '\n';
}
