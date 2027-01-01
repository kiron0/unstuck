#include <iostream>
#include <vector>
using namespace std;

vector<int> mask, note;

void paint(int node, int low, int high, int from, int to, int bit) {
    if (to <= low || high <= from) return;
    if (from <= low && high <= to) {
        mask[node] = note[node] = bit;
        return;
    }
    int left = 2 * node, middle = (low + high) / 2;
    if (note[node]) {
        mask[left] = note[left] = mask[left + 1] = note[left + 1] = note[node];
        note[node] = 0;
    }
    paint(left, low, middle, from, to, bit);
    paint(left + 1, middle, high, from, to, bit);
    mask[node] = mask[left] | mask[left + 1];
}

int ask(int node, int low, int high, int from, int to) {
    if (to <= low || high <= from) return 0;
    if (note[node]) return note[node];
    if (from <= low && high <= to) return mask[node];
    int middle = (low + high) / 2;
    return ask(2 * node, low, middle, from, to) | ask(2 * node + 1, middle, high, from, to);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> colours(n + 1), above(n + 1), size(n + 1, 1), first(n + 1), open(n + 1);
    for (int i = 1; i <= n; i++) cin >> colours[i];
    for (int i = 2; i <= n; i++) cin >> above[i];
    for (int i = n; i > 1; i--) size[above[i]] += size[i];
    open[1] = 1;
    for (int i = 2; i <= n; i++) {
        first[i] = open[above[i]];
        open[above[i]] += size[i];
        open[i] = first[i] + 1;
    }
    mask.assign(4 * n, 0);
    note.assign(4 * n, 0);
    for (int i = 1; i <= n; i++) paint(1, 0, n, first[i], first[i] + 1, 1 << (colours[i] - 1));
    while (q--) {
        int kind, group;
        cin >> kind >> group;
        int from = first[group], to = from + size[group];
        if (kind == 1) {
            int colour;
            cin >> colour;
            paint(1, 0, n, from, to, 1 << (colour - 1));
        } else {
            cout << __builtin_popcount(ask(1, 0, n, from, to)) << "\n";
        }
    }
}
