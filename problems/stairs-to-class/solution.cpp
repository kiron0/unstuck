#include <bits/stdc++.h>
using namespace std;

using Matrix = array<array<long long, 5>, 5>;
const long long MOD = 1'000'000'007;

Matrix multiply(const Matrix &a, const Matrix &b) {
    Matrix c{};
    for (int i = 0; i < 5; i++)
        for (int k = 0; k < 5; k++)
            for (int j = 0; j < 5; j++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
    return c;
}

int main() {
    long long n;
    cin >> n;

    const array<long long, 5> first = {1, 1, 2, 4, 7};
    if (n < 5) {
        cout << first[n] << '\n';
        return 0;
    }

    Matrix step{}, power{};
    step[0] = {1, 1, 0, 1, 1};
    for (int i = 1; i < 5; i++) step[i][i - 1] = 1;
    for (int i = 0; i < 5; i++) power[i][i] = 1;

    for (long long left = n - 4; left > 0; left /= 2) {
        if (left % 2) power = multiply(power, step);
        step = multiply(step, step);
    }

    long long ways = 0;
    for (int i = 0; i < 5; i++) ways = (ways + power[0][i] * first[4 - i]) % MOD;
    cout << ways << '\n';
}
