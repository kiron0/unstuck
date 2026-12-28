#include <bits/stdc++.h>
using namespace std;

const long long NONE = -1e18;

struct Part {
    long long sum = 0, head = NONE, tail = NONE, best = NONE;
};

Part combine(const Part &left, const Part &right) {
    return {
        left.sum + right.sum,
        max(left.head, left.sum + right.head),
        max(right.tail, right.sum + left.tail),
        max({left.best, right.best, left.tail + right.head}),
    };
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    int size = 1;
    while (size < n) size *= 2;

    vector<Part> parts(2 * size);
    for (int day = 0; day < n; day++) {
        long long value;
        cin >> value;
        parts[size + day] = {value, value, value, value};
    }
    for (int at = size - 1; at > 0; at--) parts[at] = combine(parts[2 * at], parts[2 * at + 1]);

    while (q--) {
        int day;
        long long value;
        cin >> day >> value;
        int at = size + day - 1;
        parts[at] = {value, value, value, value};
        for (at /= 2; at > 0; at /= 2) parts[at] = combine(parts[2 * at], parts[2 * at + 1]);
        cout << parts[1].best << '\n';
    }
}
