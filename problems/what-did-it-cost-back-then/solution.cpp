#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    unordered_map<string, vector<pair<int, int>>> history;
    while (n--) {
        string item;
        int price, day;
        cin >> item >> price >> day;
        history[item].push_back({day, price});
    }
    while (q--) {
        string item;
        int day;
        cin >> item >> day;
        const auto &changes = history[item];
        auto next = upper_bound(changes.begin(), changes.end(), pair(day, INT_MAX));
        if (next == changes.begin()) cout << "unknown\n";
        else cout << prev(next)->second << '\n';
    }
}
