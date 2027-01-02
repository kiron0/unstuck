#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        vector<long long> x(4), y(4), gaps;
        for (int i = 0; i < 4; i++) {
            cin >> x[i] >> y[i];
            for (int j = 0; j < i; j++) {
                gaps.push_back((x[i] - x[j]) * (x[i] - x[j]) + (y[i] - y[j]) * (y[i] - y[j]));
            }
        }
        sort(gaps.begin(), gaps.end());
        long long side = gaps[0];
        bool fine = side > 0 && gaps[3] == side && gaps[4] == 2 * side && gaps[5] == 2 * side;
        cout << (fine ? "yes" : "no") << "\n";
    }
}
