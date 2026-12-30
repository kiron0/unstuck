#include <bits/stdc++.h>
using namespace std;

int main() {
    string garland;
    cin >> garland;
    int n = garland.size();
    vector<vector<char>> good(n + 1, vector<char>(n + 1, 1));
    for (int left = n - 1; left >= 0; left--) {
        for (int right = left + 1; right < n; right++) {
            good[left][right] = garland[left] == garland[right] && (right - left < 2 || good[left + 1][right - 1]);
        }
    }
    vector<int> cuts(n + 1, n), ways(n + 1);
    cuts[0] = -1;
    ways[0] = 1;
    for (int size = 1; size <= n; size++) {
        for (int left = 0; left < size; left++) {
            if (good[left][size - 1]) cuts[size] = min(cuts[size], cuts[left] + 1);
        }
        for (int left = 0; left < size; left++) {
            if (good[left][size - 1] && cuts[left] + 1 == cuts[size]) ways[size] = (ways[size] + ways[left]) % 1000000007;
        }
    }
    cout << cuts[n] << ' ' << ways[n] << '\n';
}
