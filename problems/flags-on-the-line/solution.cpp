#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n;
    cin >> n;
    map<int, long long> ending;
    long long total = 0;
    while (n--) {
        int flag;
        cin >> flag;
        long long fresh = total + 1;
        long long &old = ending[flag];
        total = (total + fresh - old + mod) % mod;
        old = fresh;
    }
    cout << total << '\n';
}
