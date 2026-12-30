#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        int low, high;
        cin >> low >> high;
        int moves = 0;
        while (low != high) {
            low >>= 1;
            high >>= 1;
            moves++;
        }
        cout << (low << moves) << '\n';
    }
}
