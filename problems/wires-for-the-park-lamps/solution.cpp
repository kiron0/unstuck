#include <algorithm>
#include <climits>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> x(n), y(n), nearest(n, INT_MAX);
    vector<bool> power(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    nearest[0] = 0;
    long long total = 0;
    for (int round = 0; round < n; round++) {
        int next = -1;
        for (int i = 0; i < n; i++) {
            if (!power[i] && (next < 0 || nearest[i] < nearest[next])) next = i;
        }
        power[next] = true;
        total += nearest[next];
        for (int i = 0; i < n; i++) {
            if (!power[i]) nearest[i] = min(nearest[i], abs(x[i] - x[next]) + abs(y[i] - y[next]));
        }
    }
    cout << total << "\n";
}
