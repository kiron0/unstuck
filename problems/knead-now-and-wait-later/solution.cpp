#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> doughs(n);
    for (auto &[rise, knead] : doughs) cin >> knead >> rise;
    sort(doughs.begin(), doughs.end());

    long long after = 0;
    for (auto [rise, knead] : doughs) after = max(after, rise) + knead;
    cout << after << '\n';
}
