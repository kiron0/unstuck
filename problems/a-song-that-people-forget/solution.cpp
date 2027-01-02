#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    const long long mod = 1000000007;
    int n, wait_days, keep_days;
    cin >> n >> wait_days >> keep_days;
    vector<long long> learned(n + 1);
    learned[1] = 1;
    long long teachers = 0, answer = 0;
    for (int day = 2; day <= n; day++) {
        if (day > wait_days) teachers += learned[day - wait_days];
        if (day > keep_days) teachers += mod - learned[day - keep_days];
        teachers %= mod;
        learned[day] = teachers;
    }
    for (int day = max(1, n - keep_days + 1); day <= n; day++) answer += learned[day];
    cout << answer % mod << "\n";
}
