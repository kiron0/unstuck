#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> heights(n);
    for (long long& height : heights) cin >> height;

    set<pair<long long, int>> low, high;
    long long low_sum = 0, high_sum = 0, least = LLONG_MAX;
    int first = 0;
    for (int i = 0; i < n; i++) {
        if (i >= k) {
            pair<long long, int> gone = {heights[i - k], i - k};
            if (low.erase(gone)) {
                low_sum -= gone.first;
            } else {
                high.erase(gone);
                high_sum -= gone.first;
            }
        }
        high.insert({heights[i], i});
        high_sum += heights[i];
        auto smallest = *high.begin();
        high.erase(high.begin());
        low.insert(smallest);
        high_sum -= smallest.first;
        low_sum += smallest.first;
        auto largest = *low.rbegin();
        low.erase(largest);
        low_sum -= largest.first;
        high.insert(largest);
        high_sum += largest.first;
        while (low.size() < high.size()) {
            auto moved = *high.begin();
            high.erase(high.begin());
            low.insert(moved);
            high_sum -= moved.first;
            low_sum += moved.first;
        }
        if (i < k - 1) continue;
        long long middle = low.rbegin()->first;
        long long work = high_sum - low_sum + middle * ((long long)low.size() - (long long)high.size());
        if (work < least) {
            least = work;
            first = i - k + 2;
        }
    }
    cout << least << ' ' << first << '\n';
}
