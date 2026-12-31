#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> pictures(n + 1);
    for (int i = 1; i <= n; i++) {
        int button;
        cin >> button;
        pictures[i] = {pictures[i - 1].first ^ button, i};
    }
    sort(pictures.begin(), pictures.end());
    long long ways = 0, count = 0, sum = 0;
    for (int i = 0; i <= n; i++) {
        if (i && pictures[i].first != pictures[i - 1].first) count = sum = 0;
        ways += count * (pictures[i].second - 1) - sum;
        count++;
        sum += pictures[i].second;
    }
    cout << ways << '\n';
}
