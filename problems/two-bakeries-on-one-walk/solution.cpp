#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long left;
    cin >> n >> left;
    long long best = LLONG_MIN;
    for (int i = 1; i < n; i++) {
        long long cake;
        cin >> cake;
        best = max(best, left + cake - i);
        left = max(left, cake + i);
    }
    cout << best << '\n';
}
