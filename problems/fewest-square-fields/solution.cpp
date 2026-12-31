#include <bits/stdc++.h>
using namespace std;

bool isSquare(long long n) {
    long long side = llround(sqrt((double)n));
    return side * side == n;
}

int fields(long long n) {
    if (isSquare(n)) return 1;
    long long rest = n;
    while (rest % 4 == 0) rest /= 4;
    if (rest % 8 == 7) return 4;
    for (long long side = 1; 2 * side * side <= n; side++)
        if (isSquare(n - side * side)) return 2;
    return 3;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n;
        cin >> n;
        cout << fields(n) << '\n';
    }
}
