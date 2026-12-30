#include <bits/stdc++.h>
using namespace std;

const long long prime = 1000000007;

long long power(long long base, long long exponent) {
    long long result = 1;
    for (; exponent; exponent /= 2, base = base * base % prime) {
        if (exponent % 2) result = result * base % prime;
    }
    return result;
}

int main() {
    int n, k;
    string book;
    cin >> n >> k >> book;
    int gone = count(book.begin(), book.end(), 'o');
    int away = gone - (k - gone), out = n / 2 - gone;
    if (n % 2 || out < 0) {
        cout << 0 << '\n';
        return 0;
    }
    long long above = away + 1, below = 1;
    for (int i = 1; i <= n - k; i++) above = above * i % prime;
    for (int i = 1; i <= out; i++) below = below * i % prime;
    for (int i = 1; i <= out + away + 1; i++) below = below * i % prime;
    cout << above * power(below, prime - 2) % prime << '\n';
}
