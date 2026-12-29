#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> stones(n), jumps(n, -1);
    for (int& reach : stones) cin >> reach;

    jumps[0] = 0;
    int seen = 0;
    for (int stone = 0; stone <= seen; stone++) {
        while (seen < min(n - 1, stone + stones[stone])) jumps[++seen] = jumps[stone] + 1;
    }
    cout << jumps[n - 1] << '\n';
}
