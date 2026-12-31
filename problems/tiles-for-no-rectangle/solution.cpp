#include <bits/stdc++.h>
using namespace std;

long long multiply(long long a, long long b, long long n) { return static_cast<long long>(static_cast<__int128>(a) * b % n); }

bool prime(long long n) {
    const array<long long, 12> bases{2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};
    for (long long base : bases) {
        if (n % base == 0) return n == base;
    }
    int halvings = __builtin_ctzll(n - 1);
    for (long long base : bases) {
        long long power = 1, square = base;
        for (long long left = (n - 1) >> halvings; left; left >>= 1) {
            if (left & 1) power = multiply(power, square, n);
            square = multiply(square, square, n);
        }
        bool fine = power == 1 || power == n - 1;
        for (int i = 1; i < halvings && !fine; i++) {
            power = multiply(power, power, n);
            fine = power == n - 1;
        }
        if (!fine) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long tiles;
        cin >> tiles;
        cout << (tiles == 1 || prime(tiles) ? "row" : "rectangle") << '\n';
    }
}
