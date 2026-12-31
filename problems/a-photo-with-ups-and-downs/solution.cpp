#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n;
    string plan;
    cin >> n >> plan;

    vector<long long> ways = {1};
    for (char letter : plan) {
        size_t size = ways.size();
        vector<long long> totals(size + 1);
        for (size_t i = 0; i < size; i++) totals[i + 1] = (totals[i] + ways[i]) % mod;
        ways.resize(size + 1);
        for (size_t rank = 0; rank <= size; rank++)
            ways[rank] = letter == 'U' ? totals[rank] : (totals[size] - totals[rank] + mod) % mod;
    }
    long long sum = 0;
    for (long long count : ways) sum += count;
    cout << sum % mod << '\n';
}
