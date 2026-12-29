#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string ring;
    cin >> ring;
    int n = ring.size(), i = 0, j = 1, k = 0;
    ring += ring;
    while (i < n && j < n && k < n) {
        if (ring[i + k] == ring[j + k]) {
            k++;
            continue;
        }
        (ring[i + k] > ring[j + k] ? i : j) += k + 1;
        if (i == j) j++;
        k = 0;
    }
    cout << min(i, j) + 1 << ' ' << (k == n ? n / abs(i - j) : 1) << '\n';
}
