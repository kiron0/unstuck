#include <iostream>
#include <numeric>
using namespace std;

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, m;
        cin >> a >> m;
        long long rest = m / gcd(a, m), count = rest;
        for (long long factor = 2; factor * factor <= rest; factor++) {
            if (rest % factor != 0) continue;
            count -= count / factor;
            while (rest % factor == 0) rest /= factor;
        }
        if (rest > 1) count -= count / rest;
        cout << count << "\n";
    }
}
