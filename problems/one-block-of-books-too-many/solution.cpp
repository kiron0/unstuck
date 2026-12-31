#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> heights(n);
    for (int &height : heights) cin >> height;

    int start = static_cast<int>(is_sorted_until(heights.rbegin(), heights.rend(), greater<int>()) - heights.rbegin());
    start = n - start;
    if (start == 0) {
        cout << 0 << '\n';
        return 0;
    }
    int fewest = start;
    for (int left = 0; left == 0 || heights[left - 1] <= heights[left]; left++) {
        auto fit = lower_bound(heights.begin() + start, heights.end(), heights[left]);
        fewest = min(fewest, static_cast<int>(fit - heights.begin()) - left - 1);
    }
    cout << fewest << '\n';
}
