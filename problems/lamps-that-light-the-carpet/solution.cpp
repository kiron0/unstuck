#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long left, low, right, high;
    cin >> n >> left >> low >> right >> high;
    int useful = 0;
    while (n--) {
        long long x, y, radius;
        cin >> x >> y >> radius;
        long long dx = x - clamp(x, left, right), dy = y - clamp(y, low, high);
        useful += dx * dx + dy * dy <= radius * radius;
    }
    cout << useful << '\n';
}
