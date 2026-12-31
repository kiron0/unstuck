#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long mod = 1000003;
    int k;
    long long n;
    cin >> k >> n;
    vector<long long> rule(k), years(k), mix(k);
    for (int i = k - 1; i >= 0; i--) cin >> rule[i];
    for (long long &year : years) cin >> year;
    mix[0] = 1;
    for (int bit = 59; bit >= 0; bit--) {
        vector<long long> square(2 * size_t(k));
        int odd = int((n - 1) >> bit & 1);
        for (int i = 0; i < k; i++) {
            for (int j = 0; j < k; j++) square[i + j + odd] += mix[i] * mix[j];
        }
        for (int high = 2 * k - 1; high >= k; high--) {
            long long amount = square[high] % mod;
            for (int i = 0; i < k; i++) square[high - k + i] += amount * rule[i];
        }
        for (int i = 0; i < k; i++) mix[i] = square[i] % mod;
    }
    long long answer = 0;
    for (int i = 0; i < k; i++) answer = (answer + mix[i] * years[i]) % mod;
    cout << answer << '\n';
}
