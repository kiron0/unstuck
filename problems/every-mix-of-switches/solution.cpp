#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n;
    cin >> n;
    long long lamps = 0, mixes = 1;
    for (int i = 0; i < n; i++) {
        long long number;
        cin >> number;
        lamps |= number;
        if (i > 0) mixes = mixes * 2 % mod;
    }
    cout << lamps % mod * mixes % mod << '\n';
}
