#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int most = 1000000;
    int n, largest = 0;
    cin >> n;
    vector<bool> exists(most + 1);
    vector<int> best(most + 1, 1);
    while (n--) {
        int beat;
        cin >> beat;
        exists[beat] = true;
    }
    for (int beat = 1; beat <= most; beat++) {
        if (!exists[beat]) continue;
        largest = max(largest, best[beat]);
        for (int multiple = 2 * beat; multiple <= most; multiple += beat) best[multiple] = max(best[multiple], best[beat] + 1);
    }
    cout << largest << '\n';
}
