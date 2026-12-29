#include <bits/stdc++.h>
using namespace std;

long long power(long long base, long long exponent, long long modulus) {
    long long result = 1;
    for (; exponent; exponent /= 2) {
        if (exponent % 2) result = result * base % modulus;
        base = base * base % modulus;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    while (n--) {
        long long a, b, c;
        cin >> a >> b >> c;
        long long positions = power(b, c, 1000000006);
        cout << power(a, positions, 1000000007) << '\n';
    }
}
