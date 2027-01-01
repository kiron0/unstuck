#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> totals(n);
    for (long long &total : totals) cin >> total;
    partial_sum(totals.begin(), totals.end(), totals.begin());

    long long lead = totals[n - 1];
    for (int end = n - 2; end >= 1; end--) lead = max(lead, totals[end] - lead);
    cout << lead << '\n';
}
