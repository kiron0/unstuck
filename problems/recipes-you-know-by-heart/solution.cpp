#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> counts(n + 1);
    for (int i = 0; i < n; i++) {
        int times;
        cin >> times;
        counts[min(times, n)]++;
    }

    int h = n, total = counts[n];
    while (total < h) total += counts[--h];
    cout << h << '\n';
}
