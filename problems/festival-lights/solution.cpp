#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> colour(n);
    for (int &c : colour) cin >> c;

    vector<int> count(k + 1);
    int present = 0, left = 0, best = n + 1;
    for (int right = 0; right < n; right++) {
        if (count[colour[right]]++ == 0) present++;
        while (present == k) {
            best = min(best, right - left + 1);
            if (--count[colour[left]] == 0) present--;
            left++;
        }
    }

    cout << (best > n ? -1 : best) << '\n';
}
