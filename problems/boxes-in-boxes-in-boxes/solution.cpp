#include <bits/stdc++.h>
using namespace std;

const array<long long, 12> SMALL{2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};

long long multiply(long long a, long long b, long long n) { return static_cast<long long>(static_cast<__int128>(a) * b % n); }

bool prime(long long n) {
    for (long long base : SMALL) {
        if (n % base == 0) return n == base;
    }
    int halvings = __builtin_ctzll(n - 1);
    for (long long base : SMALL) {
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

long long divisor(long long n) {
    for (long long base : SMALL) {
        if (n % base == 0) return base;
    }
    for (long long c = 1;; c++) {
        auto walk = [&](long long x) { return (multiply(x, x, n) + c) % n; };
        long long slow = 2, fast = 2, product = 1;
        for (int step = 1;; step++) {
            slow = walk(slow);
            fast = walk(walk(fast));
            long long distance = abs(slow - fast);
            if (distance) {
                long long next = multiply(product, distance, n);
                if (!next) return gcd(n, distance);
                product = next;
                if (step % 100) continue;
            }
            long long found = gcd(n, product);
            if (found > 1) return found;
            if (!distance) break;
        }
    }
}

void factor(long long n, vector<long long> &list) {
    if (prime(n)) {
        list.push_back(n);
        return;
    }
    long long part = divisor(n);
    factor(part, list);
    factor(n / part, list);
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long cookies;
        cin >> cookies;
        vector<long long> list;
        factor(cookies, list);
        sort(list.begin(), list.end());
        for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i];
        cout << '\n';
    }
}
