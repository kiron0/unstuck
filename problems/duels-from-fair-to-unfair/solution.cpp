#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> strengths(n);
    for (int &strength : strengths) cin >> strength;
    sort(strengths.begin(), strengths.end());

    auto count = [&](int most) {
        long long pairs = 0;
        for (int left = 0, right = 0; right < n; right++) {
            while (strengths[right] - strengths[left] > most) left++;
            pairs += right - left;
        }
        return pairs;
    };

    int low = 0, high = strengths.back() - strengths.front();
    while (low < high) {
        int middle = low + (high - low) / 2;
        if (count(middle) >= k) high = middle;
        else low = middle + 1;
    }
    cout << low << '\n';
}
