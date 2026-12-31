#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> colours(n);
    for (int &colour : colours) cin >> colour;
    vector<int> need(n);
    for (int left = n - 1; left >= 0; left--) {
        int inner = 0;
        for (int right = left + 1; right < n; right++) {
            int old = need[right];
            need[right] = colours[left] == colours[right] ? inner : 1 + min(old, need[right - 1]);
            inner = old;
        }
    }
    cout << need[n - 1] << '\n';
}
