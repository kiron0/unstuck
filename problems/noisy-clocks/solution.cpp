#include <bits/stdc++.h>
using namespace std;

long long n;
vector<long long> clocks;

long long addClock(size_t first, long long every) {
    long long noisy = 0;
    for (size_t i = first; i < clocks.size(); i++) {
        long long step = clocks[i] / gcd(every, clocks[i]);
        if (step > n / every) continue;
        noisy += n / (every * step) - addClock(i + 1, every * step);
    }
    return noisy;
}

int main() {
    int k;
    cin >> n >> k;
    clocks.resize(k);
    for (long long& rhythm : clocks) cin >> rhythm;

    cout << addClock(0, 1) << '\n';
}
