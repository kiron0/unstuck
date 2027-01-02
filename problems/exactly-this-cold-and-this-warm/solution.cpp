#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    int last_forbidden = 0, last_cold = 0, last_warm = 0;
    long long stretches = 0;
    for (int day = 1; day <= n; day++) {
        int degrees;
        cin >> degrees;
        if (degrees < a || degrees > b) last_forbidden = day;
        if (degrees == a) last_cold = day;
        if (degrees == b) last_warm = day;
        stretches += max(0, min(last_cold, last_warm) - last_forbidden);
    }
    cout << stretches << "\n";
}
