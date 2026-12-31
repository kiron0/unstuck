#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000;

struct Block {
    long long total = 0, factor = 1, extra = 0;
};

vector<Block> blocks;

void note(int block, int size, long long factor, long long extra) {
    Block &here = blocks[block];
    here.total = (here.total * factor + size * extra) % MOD;
    here.factor = here.factor * factor % MOD;
    here.extra = (here.extra * factor + extra) % MOD;
}

void pass(int block, int left, int right) {
    note(2 * block, left, blocks[block].factor, blocks[block].extra);
    note(2 * block + 1, right, blocks[block].factor, blocks[block].extra);
    blocks[block].factor = 1;
    blocks[block].extra = 0;
}

void change(int block, int from, int to, int a, int b, long long factor, long long extra) {
    if (b < from || to < a) return;
    if (a <= from && to <= b) return note(block, to - from + 1, factor, extra);
    int middle = (from + to) / 2;
    pass(block, middle - from + 1, to - middle);
    change(2 * block, from, middle, a, b, factor, extra);
    change(2 * block + 1, middle + 1, to, a, b, factor, extra);
    blocks[block].total = (blocks[2 * block].total + blocks[2 * block + 1].total) % MOD;
}

long long ask(int block, int from, int to, int a, int b) {
    if (b < from || to < a) return 0;
    if (a <= from && to <= b) return blocks[block].total;
    int middle = (from + to) / 2;
    pass(block, middle - from + 1, to - middle);
    return ask(2 * block, from, middle, a, b) + ask(2 * block + 1, middle + 1, to, a, b);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    blocks.resize(4 * size_t(n));
    for (int i = 1; i <= n; i++) {
        int price;
        cin >> price;
        change(1, 1, n, i, i, 0, price);
    }
    while (q--) {
        int kind, a, b;
        cin >> kind >> a >> b;
        if (kind == 1) {
            int factor, extra;
            cin >> factor >> extra;
            change(1, 1, n, a, b, factor, extra);
        } else {
            cout << ask(1, 1, n, a, b) % MOD << '\n';
        }
    }
}
