#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> rest(n + 1);
    for (int i = 0; i < n; i++) cin >> rest[i];
    for (int i = n - 1; i >= 0; i--) rest[i] += rest[i + 1];
    vector<vector<int>> best(n, vector<int>(n + 1, -1));
    function<int(int, int)> play = [&](int plate, int largest) {
        if (plate + 2 * largest >= n) return rest[plate];
        int &value = best[plate][largest];
        if (value >= 0) return value;
        int least = INT_MAX;
        for (int take = 1; take <= 2 * largest; take++) least = min(least, play(plate + take, max(largest, take)));
        return value = rest[plate] - least;
    };
    cout << play(0, 1) << '\n';
}
