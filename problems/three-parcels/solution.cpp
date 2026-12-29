#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> weights(n);
    for (auto& weight : weights) cin >> weight;
    sort(weights.begin(), weights.end());

    pair<long long, long long> best = {LLONG_MAX, 0};
    for (int first = 0; first < n - 2; first++) {
        int left = first + 1, right = n - 1;
        while (left < right) {
            long long total = weights[first] + weights[left] + weights[right];
            best = min(best, {abs(total - x), total});
            if (total < x) left++;
            else right--;
        }
    }

    cout << best.second << '\n';
}
