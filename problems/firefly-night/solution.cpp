#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, L, R;
    cin >> n >> L >> R;

    long long total = 0;
    for (long long flashes = 1; flashes <= n / flashes; flashes++) {
        long long last = min(R, n / flashes);
        long long first = max(L, n / (flashes + 1) + 1);
        if (first <= last) total += flashes * (last - first + 1);
    }
    long long root = sqrtl(n);
    while (root * root > n) root--;
    while ((root + 1) * (root + 1) <= n) root++;
    for (long long firefly = L; firefly <= min(R, n / (root + 1)); firefly++) total += n / firefly;
    cout << total << '\n';
}
