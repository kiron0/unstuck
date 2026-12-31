#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> wishes(n);
    for (long long &wish : wishes) cin >> wish;

    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long rounds = i < k ? wishes[k - 1] : wishes[k - 1] - 1;
        total += min(wishes[i], rounds);
    }
    cout << total << '\n';
}
