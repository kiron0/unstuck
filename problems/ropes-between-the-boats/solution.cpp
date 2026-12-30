#include <bits/stdc++.h>
using namespace std;

vector<vector<pair<int, int>>> parts;
vector<int> leader, joined, groups;

void place(int part, int low, int high, int from, int to, pair<int, int> rope) {
    if (to < low || high < from) return;
    if (from <= low && high <= to) {
        parts[part].push_back(rope);
        return;
    }
    int middle = (low + high) / 2;
    place(2 * part, low, middle, from, to, rope);
    place(2 * part + 1, middle + 1, high, from, to, rope);
}

int find(int boat) {
    while (leader[boat] > 0) boat = leader[boat];
    return boat;
}

void visit(int part, int low, int high, int n) {
    vector<pair<int, int>> undo;
    for (const auto &[a, b] : parts[part]) {
        int large = find(a), little = find(b);
        if (large == little) continue;
        if (leader[large] > leader[little]) swap(large, little);
        undo.push_back({little, leader[little]});
        leader[large] += leader[little];
        leader[little] = large;
        n--;
    }
    if (low == high) {
        groups[low] = n;
    } else {
        int middle = (low + high) / 2;
        visit(2 * part, low, middle, n);
        visit(2 * part + 1, middle + 1, high, n);
    }
    while (!undo.empty()) {
        int little = undo.back().first, old = undo.back().second;
        undo.pop_back();
        leader[leader[little]] -= old;
        leader[little] = old;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    parts.resize(4 * q);
    leader.assign(n + 1, -1);
    groups.resize(q);
    map<pair<int, int>, int> tied;
    for (int i = 0; i < q; i++) {
        char sign;
        int a, b;
        cin >> sign >> a >> b;
        pair<int, int> rope(min(a, b), max(a, b));
        if (sign == '+') {
            tied[rope] = i;
        } else {
            place(1, 0, q - 1, tied[rope], i - 1, rope);
            tied.erase(rope);
        }
    }
    for (const auto &[rope, from] : tied) place(1, 0, q - 1, from, q - 1, rope);
    visit(1, 0, q - 1, n);
    for (int count : groups) cout << count << '\n';
}
