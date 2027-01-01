#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n, k;
        cin >> n >> k;
        long long place = 2 * k;
        while (place > n) place = 2 * (place - n) - 1;
        cout << place << '\n';
    }
}
