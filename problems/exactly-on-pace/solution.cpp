#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long k;
    cin >> n >> k;

    map<long long, int> seen = {{0, 1}};
    long long lead = 0, stretches = 0;
    for (int i = 0; i < n; i++) {
        long long day;
        cin >> day;
        lead += day - k;
        stretches += seen[lead]++;
    }

    cout << stretches << '\n';
}
