#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    bitset<1'000'001> sums;
    sums[0] = true;
    int total = 0;
    while (n--) {
        int thing;
        cin >> thing;
        sums |= sums << thing;
        total += thing;
    }

    int left = total / 2;
    while (!sums[left]) left--;
    cout << total - 2 * left << ' ' << sums.count() << '\n';
}
