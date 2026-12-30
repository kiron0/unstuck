#include <bits/stdc++.h>
using namespace std;

struct Event {
    string kind;
    int a, b;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> tanks(n), values;
    for (int &tank : tanks) cin >> tank;
    values = tanks;
    vector<Event> events(q);
    for (Event &event : events) {
        cin >> event.kind >> event.a >> event.b;
        if (event.kind == "set") values.push_back(event.b);
    }
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    vector<int> tree(values.size() + 1);
    auto change = [&](int value, int by) {
        size_t at = size_t(lower_bound(values.begin(), values.end(), value) - values.begin()) + 1;
        for (; at < tree.size(); at += at & -at) tree[at] += by;
    };
    auto warmest = [&](int value) {
        size_t at = size_t(upper_bound(values.begin(), values.end(), value) - values.begin());
        int sum = 0;
        for (; at; at -= at & -at) sum += tree[at];
        return sum;
    };
    for (int tank : tanks) change(tank, 1);
    for (const Event &event : events) {
        if (event.kind == "ask") {
            cout << warmest(event.b) - warmest(event.a - 1) << '\n';
        } else {
            change(tanks[event.a - 1], -1);
            tanks[event.a - 1] = event.b;
            change(event.b, 1);
        }
    }
}
