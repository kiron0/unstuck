#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long best = 1, worst = 1, record = LLONG_MIN, door;
    while (n--) {
        cin >> door;
        tie(worst, best) = minmax({door, best * door, worst * door});
        record = max(record, best);
    }
    cout << record << '\n';
}
