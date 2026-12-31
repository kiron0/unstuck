#include <bits/stdc++.h>
using namespace std;

vector<long long> cards, sums;

void build(int block, int low, int high) {
    if (low == high) {
        sums[block] = cards[low];
        return;
    }
    int middle = (low + high) / 2;
    build(2 * block, low, middle);
    build(2 * block + 1, middle + 1, high);
    sums[block] = sums[2 * block] + sums[2 * block + 1];
}

void roll(int block, int low, int high, int from, int to) {
    if (from > high || to < low || sums[block] == high - low + 1) return;
    if (low == high) {
        sums[block] = (long long)sqrtl((long double)sums[block]);
        return;
    }
    int middle = (low + high) / 2;
    roll(2 * block, low, middle, from, to);
    roll(2 * block + 1, middle + 1, high, from, to);
    sums[block] = sums[2 * block] + sums[2 * block + 1];
}

long long ask(int block, int low, int high, int from, int to) {
    if (from > high || to < low) return 0;
    if (from <= low && high <= to) return sums[block];
    int middle = (low + high) / 2;
    return ask(2 * block, low, middle, from, to) + ask(2 * block + 1, middle + 1, high, from, to);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    cards.resize(n + 1);
    sums.resize(4 * size_t(n));
    for (int i = 1; i <= n; i++) cin >> cards[i];
    build(1, 1, n);
    while (q--) {
        int type, from, to;
        cin >> type >> from >> to;
        if (type == 1) roll(1, 1, n, from, to);
        else cout << ask(1, 1, n, from, to) << '\n';
    }
}
