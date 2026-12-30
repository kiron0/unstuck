#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> sticks(n);
    for (int& stick : sticks) cin >> stick;
    sort(sticks.begin(), sticks.end());

    long long ways = 0;
    for (int i = 0; i < n; i++) {
        int end = i + 2;
        for (int j = i + 1; j < n; j++) {
            end = max(end, j + 1);
            while (end < n && sticks[end] < sticks[i] + sticks[j]) end++;
            ways += end - j - 1;
        }
    }
    cout << ways << '\n';
}
