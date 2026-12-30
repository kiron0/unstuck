#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<int> next(n + 1);
    for (int i = 1; i <= n; i++) cin >> next[i];
    int first = a, second = b;
    while (first != second) {
        first = first ? next[first] : b;
        second = second ? next[second] : a;
    }
    if (!first) {
        cout << "none\n";
        return 0;
    }
    int left = 0;
    for (int pond = first; pond; pond = next[pond]) left++;
    cout << first << ' ' << left << '\n';
}
