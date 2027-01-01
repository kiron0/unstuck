#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<long long> best_up_to(const vector<long long>& limits) {
    vector<long long> sums(limits.size());
    vector<int> open;
    for (int i = 0; i < (int)limits.size(); i++) {
        while (!open.empty() && limits[open.back()] > limits[i]) open.pop_back();
        int before = open.empty() ? -1 : open.back();
        sums[i] = (before < 0 ? 0 : sums[before]) + limits[i] * (i - before);
        open.push_back(i);
    }
    return sums;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> limits(n);
    for (long long& limit : limits) cin >> limit;
    vector<long long> left = best_up_to(limits);
    reverse(limits.begin(), limits.end());
    vector<long long> right = best_up_to(limits);

    long long best = 0;
    for (int i = 0; i < n; i++) {
        int mirrored = n - 1 - i;
        best = max(best, left[i] + right[mirrored] - limits[mirrored]);
    }
    cout << best << "\n";
}
