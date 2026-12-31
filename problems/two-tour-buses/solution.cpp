#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> changes(n);
    long long total = 0;
    for (long long &change : changes) {
        long long coast, hills;
        cin >> coast >> hills;
        total += hills;
        change = coast - hills;
    }
    sort(changes.begin(), changes.end());
    cout << accumulate(changes.begin(), changes.begin() + k, total) << '\n';
}
