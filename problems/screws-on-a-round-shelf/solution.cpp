#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> boxes(n);
    for (int& box : boxes) cin >> box;

    auto start = partition_point(boxes.begin(), boxes.end(), [&](int box) { return box > boxes.back(); });
    while (q--) {
        int wish;
        cin >> wish;
        bool front = start != boxes.begin() && wish > boxes.back();
        auto from = front ? boxes.begin() : start;
        auto to = front ? start : boxes.end();
        auto place = lower_bound(from, to, wish);
        cout << (place == to ? 0 : place - boxes.begin() + 1) << ' ';
    }
    cout << '\n';
}
