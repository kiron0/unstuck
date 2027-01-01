#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const unsigned long long mod = 1000000007, base = 911382323;
    int n;
    string text;
    cin >> n >> text;

    int start = 0, end = n - 1, pieces = 0;
    unsigned long long left = 0, right = 0, power = 1;
    for (int i = 0, j = n - 1; i < j; i++, j--) {
        left = (left * base + text[i]) % mod;
        right = (text[j] * power + right) % mod;
        power = power * base % mod;
        if (left != right || text.compare(start, i - start + 1, text, j, end - j + 1) != 0) continue;
        pieces += 2;
        start = i + 1;
        end = j - 1;
        left = right = 0;
        power = 1;
    }
    cout << pieces + (start <= end) << '\n';
}
