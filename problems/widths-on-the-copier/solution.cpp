#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<long long> factors(k), widths{1};
    for (long long &factor : factors) cin >> factor;
    vector<int> fingers(k);
    while (int(widths.size()) < n) {
        long long next = LLONG_MAX;
        for (int i = 0; i < k; i++) next = min(next, factors[i] * widths[fingers[i]]);
        for (int i = 0; i < k; i++) {
            if (factors[i] * widths[fingers[i]] == next) fingers[i]++;
        }
        widths.push_back(next);
    }
    cout << widths[n - 1] << '\n';
}
