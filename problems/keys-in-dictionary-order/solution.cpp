#include <bits/stdc++.h>
using namespace std;

long long branch(long long start, long long n) {
    long long size = 0;
    for (long long from = start, to = start + 1; from <= n; from *= 10, to *= 10)
        size += min(n + 1, to) - from;
    return size;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n, k;
        cin >> n >> k;
        long long key = 1, left = k - 1;
        while (left > 0) {
            long long size = branch(key, n);
            if (size <= left) {
                left -= size;
                key++;
            } else {
                left--;
                key *= 10;
            }
        }
        cout << key << '\n';
    }
}
