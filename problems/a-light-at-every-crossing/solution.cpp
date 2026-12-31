#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int top = 1000001;
    int n;
    cin >> n;
    vector<array<int, 4>> events;
    for (int i = 0; i < n; i++) {
        int x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        if (x1 == x2) {
            events.push_back({x1, 1, min(y1, y2), max(y1, y2)});
        } else {
            events.push_back({min(x1, x2), 0, y1, 0});
            events.push_back({max(x1, x2), 2, y1, 0});
        }
    }
    sort(events.begin(), events.end());
    vector<int> tree(top + 1);
    auto upTo = [&](int height) {
        int sum = 0;
        for (int i = height + 1; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    };
    long long crossings = 0;
    for (const auto &[x, kind, low, high] : events) {
        if (kind == 1) {
            crossings += upTo(high) - upTo(low - 1);
        } else {
            for (int i = low + 1; i <= top; i += i & -i) tree[i] += 1 - kind;
        }
    }
    cout << crossings << '\n';
}
