#include <bits/stdc++.h>
using namespace std;

int main() {
    int digit, k;
    cin >> digit >> k;
    vector<bool> seen(k);
    int rest = digit % k, presses = 1;
    while (rest != 0 && !seen[rest]) {
        seen[rest] = true;
        rest = (rest * 10 + digit) % k;
        presses++;
    }
    cout << (rest == 0 ? presses : -1) << '\n';
}
