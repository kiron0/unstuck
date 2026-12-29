#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, start;
    cin >> n >> start;
    vector<int> cards(n + 1), tree(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> cards[i];
        tree[i] = i & -i;
    }

    int place = start - 1;
    for (int left = n; left > 0;) {
        int at = 0, need = place + 1;
        for (int step = 1 << (31 - __builtin_clz(n)); step > 0; step >>= 1) {
            if (at + step > n || tree[at + step] >= need) continue;
            at += step;
            need -= tree[at];
        }
        int child = at + 1;
        for (int i = child; i <= n; i += i & -i) tree[i]--;

        cout << child << (--left ? ' ' : '\n');
        if (left) place = (place + cards[child] - 1) % left;
    }
}
