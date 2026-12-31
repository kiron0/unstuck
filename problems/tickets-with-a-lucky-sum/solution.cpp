#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    string limit;
    int d;
    cin >> limit >> d;

    vector<long long> smaller(d);
    int equal = 0;
    for (char sign : limit) {
        int border = sign - '0';
        vector<long long> next(d);
        for (int rest = 0; rest < d; rest++)
            for (int digit = 0; digit < 10; digit++) next[(rest + digit) % d] += smaller[rest];
        for (int digit = 0; digit < border; digit++) next[(equal + digit) % d]++;
        for (long long &count : next) count %= mod;
        equal = (equal + border) % d;
        smaller = next;
    }
    cout << (smaller[0] + (equal == 0) - 1 + mod) % mod << '\n';
}
