#include <bits/stdc++.h>
using namespace std;

const long long firstMod = 1000000007, secondMod = 998244353;

struct Part {
    long long forwards[2], backwards[2];
    int size;
};

const long long mods[2] = {firstMod, secondMod};
vector<array<long long, 2>> powers;

Part join(const Part &a, const Part &b) {
    Part both;
    both.size = a.size + b.size;
    for (int k = 0; k < 2; k++) {
        both.forwards[k] = (a.forwards[k] * powers[b.size][k] + b.forwards[k]) % mods[k];
        both.backwards[k] = (b.backwards[k] * powers[a.size][k] + a.backwards[k]) % mods[k];
    }
    return both;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string sign;
    cin >> n >> m >> sign;
    powers.resize(n + 1);
    powers[0] = {1, 1};
    for (int i = 1; i <= n; i++) {
        for (int k = 0; k < 2; k++) powers[i][k] = powers[i - 1][k] * 91138233 % mods[k];
    }

    auto single = [](char letter) {
        return Part{{letter, letter}, {letter, letter}, 1};
    };
    const Part none{{0, 0}, {0, 0}, 0};
    vector<Part> tree(2 * n, none);
    for (int i = 0; i < n; i++) tree[n + i] = single(sign[i]);
    for (int i = n - 1; i > 0; i--) tree[i] = tree[2 * i].size + tree[2 * i + 1].size <= n ? join(tree[2 * i], tree[2 * i + 1]) : none;

    while (m--) {
        int kind, a;
        cin >> kind >> a;
        if (kind == 1) {
            char letter;
            cin >> letter;
            int i = n + a - 1;
            tree[i] = single(letter);
            for (i /= 2; i > 0; i /= 2) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
            continue;
        }
        int b;
        cin >> b;
        Part left = none, right = none;
        for (int l = n + a - 1, r = n + b; l < r; l /= 2, r /= 2) {
            if (l % 2) left = join(left, tree[l++]);
            if (r % 2) right = join(tree[--r], right);
        }
        Part all = join(left, right);
        bool fine = all.forwards[0] == all.backwards[0] && all.forwards[1] == all.backwards[1];
        cout << (fine ? "yes" : "no") << '\n';
    }
}
