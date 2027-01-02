#include <iostream>
using namespace std;

int main() {
    const long long mod = 1000000007;
    int m;
    long long rounds, value;
    cin >> m >> rounds >> value;
    long long factor = 1, shift = 0;
    for (int i = 0; i < m; i++) {
        long long a, b;
        cin >> a >> b;
        shift = (shift * a + b) % mod;
        factor = factor * a % mod;
    }
    for (; rounds > 0; rounds /= 2) {
        if (rounds % 2) value = (value * factor + shift) % mod;
        shift = (shift * factor + shift) % mod;
        factor = factor * factor % mod;
    }
    cout << value << "\n";
}
