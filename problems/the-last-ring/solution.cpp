#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> bells(n);
    for (int& bell : bells) cin >> bell;

    vector best(n, vector<int>(n));
    for (int length = 2; length < n; length++) {
        for (int left = 0; left + length < n; left++) {
            int right = left + length;
            for (int last = left + 1; last < right; last++) {
                int total = best[left][last] + bells[left] * bells[last] * bells[right] + best[last][right];
                best[left][right] = max(best[left][right], total);
            }
        }
    }
    cout << best[0][n - 1] << '\n';
}
