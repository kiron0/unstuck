#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        if (a < b) swap(a, b);
        bool first = a == b || a * a - a * b - b * b > 0;
        cout << (first ? "first" : "second") << '\n';
    }
}
