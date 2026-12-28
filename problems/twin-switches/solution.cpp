#include <bits/stdc++.h>
using namespace std;

const int BITS = 20;

struct Trie {
    vector<array<int, 2>> branch = {{0, 0}, {0, 0}};
    vector<int> count = {0, 0};

    void change(int panel, int by) {
        int at = 1;
        for (int bit = BITS - 1; bit >= 0; bit--) {
            int side = panel >> bit & 1;
            if (!branch[at][side]) {
                branch[at][side] = branch.size();
                branch.push_back({0, 0});
                count.push_back(0);
            }
            at = branch[at][side];
            count[at] += by;
        }
    }

    int brightest(int panel) const {
        int at = 1, light = 0;
        for (int bit = BITS - 1; bit >= 0; bit--) {
            int same = panel >> bit & 1;
            int flip = branch[at][1 - same];
            if (count[flip] > 0) {
                light |= 1 << bit;
                at = flip;
            } else {
                at = branch[at][same];
            }
        }
        return light;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> panels(n);
    for (int &panel : panels) cin >> panel;

    Trie trie;
    int best = 0;
    trie.change(panels[0], 1);
    for (int i = 1; i < n; i++) {
        if (i > k) trie.change(panels[i - k - 1], -1);
        best = max(best, trie.brightest(panels[i]));
        trie.change(panels[i], 1);
    }

    cout << best << '\n';
}
