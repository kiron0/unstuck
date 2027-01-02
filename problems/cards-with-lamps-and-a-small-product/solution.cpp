#include <iostream>
using namespace std;

int main() {
    const long long mod = 1000000007;
    int p;
    cin >> p;
    long long top = (1LL << p) - 1;
    long long result = top % mod, power = (top - 1) % mod;
    for (long long pairs = (1LL << (p - 1)) - 1; pairs > 0; pairs /= 2) {
        if (pairs % 2) result = result * power % mod;
        power = power * power % mod;
    }
    cout << result << "\n";
}
