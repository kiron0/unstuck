#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<int, vector<int>, greater<int>> levels;
    for (int i = 1; i <= n; i++) {
        int letter;
        cin >> letter;
        levels[letter].push_back(i);
    }
    vector<int> done;
    int last = 0;
    for (auto &[urgency, level] : levels) {
        rotate(level.begin(), upper_bound(level.begin(), level.end(), last), level.end());
        done.insert(done.end(), level.begin(), level.end());
        last = level.back();
    }
    for (int i = 0; i < n; i++) cout << done[i] << (i + 1 < n ? ' ' : '\n');
}
