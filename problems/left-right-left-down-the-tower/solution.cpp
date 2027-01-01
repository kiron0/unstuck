#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, best = 0;
    cin >> n;
    vector<int> via_left(n + 1), via_right(n + 1);
    for (int i = 1; i <= n; i++) {
        int left, right;
        cin >> left >> right;
        if (left) via_left[left] = via_right[i] + 1;
        if (right) via_right[right] = via_left[i] + 1;
        best = max({best, via_left[i], via_right[i]});
    }
    cout << best << "\n";
}
