#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    const unsigned long long balloons = 0xAAAAAAAAAAAAAAAAULL;
    unsigned long long digits = (static_cast<unsigned long long>(n) + balloons) ^ balloons;
    string row;
    while (digits > 0) {
        row.push_back(digits % 2 ? '1' : '0');
        digits /= 2;
    }
    reverse(row.begin(), row.end());
    cout << (row.empty() ? "0" : row) << '\n';
}
