#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string first, second;
    cin >> n >> m >> first >> second;
    if (first + second != second + first) cout << "-\n";
    else cout << first.substr(0, gcd(n, m)) << '\n';
}
