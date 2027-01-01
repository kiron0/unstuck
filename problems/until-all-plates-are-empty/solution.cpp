#include <bits/stdc++.h>
using namespace std;

const long long mod = 998244353;

long long power(long long base, long long exponent) {
    long long result = 1;
    while (exponent > 0) {
        if (exponent % 2) result = result * base % mod;
        base = base * base % mod;
        exponent /= 2;
    }
    return result;
}

int main() {
    int n;
    cin >> n;
    array<int, 4> count{};
    for (int i = 0; i < n; i++) {
        int plate;
        cin >> plate;
        count[plate]++;
    }
    vector<long long> inverse(n + 1);
    for (int i = 1; i <= n; i++) inverse[i] = power(i, mod - 2);

    vector<vector<long long>> before, now;
    for (int c = 0; c <= count[3]; c++) {
        now.assign(n + 2, vector<long long>(n + 2));
        for (int b = 0; b + c <= n; b++) {
            for (int a = 0; a + b + c <= n; a++) {
                int left = a + b + c;
                if (left == 0) continue;
                long long sum = n;
                if (a > 0) sum += a * now[b][a - 1];
                if (b > 0) sum += b * now[b - 1][a + 1];
                if (c > 0) sum += c * before[b + 1][a];
                now[b][a] = sum % mod * inverse[left] % mod;
            }
        }
        swap(before, now);
    }
    cout << before[count[2]][count[1]] << '\n';
}
