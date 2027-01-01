#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> colours(n);
    vector<set<int>> boards(31);
    for (int i = 0; i < n; i++) {
        cin >> colours[i];
        boards[colours[i]].insert(boards[colours[i]].end(), i + 1);
    }
    while (q--) {
        int kind, a, b;
        cin >> kind >> a >> b;
        if (kind == 1) {
            boards[colours[a - 1]].erase(a);
            colours[a - 1] = b;
            boards[b].insert(a);
            continue;
        }
        int different = 0;
        for (const set<int> &places : boards) {
            auto it = places.lower_bound(a);
            different += it != places.end() && *it <= b;
        }
        cout << different << '\n';
    }
}
