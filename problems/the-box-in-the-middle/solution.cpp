#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> boxes(n);
    for (int &box : boxes) cin >> box;
    long long right = accumulate(boxes.begin(), boxes.end(), 0LL);
    long long left = 0;
    int fair = 0, first = 0;
    for (int i = 0; i < n; i++) {
        right -= boxes[i];
        if (left == right) {
            if (!fair) first = i + 1;
            fair++;
        }
        left += boxes[i];
    }
    cout << fair << ' ' << first << '\n';
}
