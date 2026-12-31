#include <bits/stdc++.h>
using namespace std;

int main() {
    const int mod = 1000000007;
    int n, k;
    cin >> n >> k;
    vector<int> lines(k + 1);
    lines[0] = 1;
    for (int person = 2; person <= n; person++) {
        for (int j = 1; j <= k; j++) lines[j] = (lines[j] + lines[j - 1]) % mod;
        for (int j = k; j >= person; j--) lines[j] = (lines[j] - lines[j - person] + mod) % mod;
    }
    cout << lines[k] << '\n';
}
