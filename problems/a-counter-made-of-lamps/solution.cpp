#include <bits/stdc++.h>
using namespace std;

long long lit(long long count) {
    long long lamps = 0;
    for (long long half = 1; half < count; half *= 2) {
        lamps += count / (2 * half) * half + max(0LL, count % (2 * half) - half);
    }
    return lamps;
}

int main() {
    long long a, b;
    cin >> a >> b;
    cout << lit(b + 1) - lit(a) << '\n';
}
