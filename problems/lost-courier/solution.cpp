#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> next(n + 1);
    for (int i = 1; i <= n; i++) cin >> next[i];

    int slow = 1, fast = 1;
    do {
        slow = next[slow];
        fast = next[next[fast]];
    } while (fast != 0 && slow != fast);

    if (fast == 0) {
        cout << -1 << '\n';
        return 0;
    }

    int first = 1;
    while (first != slow) {
        first = next[first];
        slow = next[slow];
    }

    int length = 1;
    for (int house = next[first]; house != first; house = next[house]) length++;

    cout << first << ' ' << length << '\n';
}
