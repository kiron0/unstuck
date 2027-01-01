#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> heights(n);
    for (int &height : heights) cin >> height;
    sort(heights.begin(), heights.end());

    long long pairs = 0;
    int low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        while (low < i && heights[i] - heights[low] > k) low++;
        high = max(high, low);
        while (high < i && heights[i] - heights[high] >= k) high++;
        pairs += high - low;
    }
    cout << pairs << '\n';
}
