#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long x1, y1, x2, y2, x3, y3, x4, y4;
        cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3 >> x4 >> y4;
        long long width = max(0LL, min(x2, x4) - max(x1, x3));
        long long height = max(0LL, min(y2, y4) - max(y1, y3));
        cout << (x2 - x1) * (y2 - y1) + (x4 - x3) * (y4 - y3) - width * height << '\n';
    }
}
