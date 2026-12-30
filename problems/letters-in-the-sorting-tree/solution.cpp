#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<int, int> passed{{0, -1}, {INT_MAX, -1}};
    for (int i = 0; i < n; i++) {
        int letter;
        cin >> letter;
        auto above = passed.lower_bound(letter);
        auto below = prev(above);
        int count = max(above->second, below->second) + 1;
        passed.emplace_hint(above, letter, count);
        cout << count << (i + 1 < n ? ' ' : '\n');
    }
}
