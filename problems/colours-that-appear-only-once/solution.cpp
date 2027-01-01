#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, first;
    cin >> n >> first;
    vector<int> colour(n + 1), next(n + 1);
    for (int i = 1; i <= n; i++) cin >> colour[i];
    for (int i = 1; i <= n; i++) cin >> next[i];

    int *link = &first;
    while (*link) {
        int ring = *link, end = ring;
        while (next[end] && colour[next[end]] == colour[ring]) end = next[end];
        if (end == ring) {
            link = &next[ring];
        } else {
            *link = next[end];
        }
    }

    if (first == 0) {
        cout << 0 << '\n';
        return 0;
    }
    for (int ring = first; ring; ring = next[ring]) cout << ring << (next[ring] ? ' ' : '\n');
}
