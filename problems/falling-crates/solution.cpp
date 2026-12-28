#include <bits/stdc++.h>
using namespace std;

struct Floor {
    vector<long long> highest, mark;

    Floor(int w) : highest(4 * w), mark(4 * w) {}

    long long ask(int part, int low, int high, int from, int to) const {
        if (to < low || high < from) return 0;
        if (from <= low && high <= to) return highest[part];
        int middle = (low + high) / 2;
        return max({mark[part], ask(2 * part, low, middle, from, to), ask(2 * part + 1, middle + 1, high, from, to)});
    }

    void store(int part, int low, int high, int from, int to, long long top) {
        if (to < low || high < from) return;
        highest[part] = max(highest[part], top);
        if (from <= low && high <= to) {
            mark[part] = top;
            return;
        }
        int middle = (low + high) / 2;
        store(2 * part, low, middle, from, to, top);
        store(2 * part + 1, middle + 1, high, from, to, top);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, w;
    cin >> n >> w;
    Floor floor(w);
    while (n--) {
        int a, b, h;
        cin >> a >> b >> h;
        long long top = floor.ask(1, 1, w, a, b) + h;
        floor.store(1, 1, w, a, b, top);
        cout << top << '\n';
    }
}
