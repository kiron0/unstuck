#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int a, b, k;
vector<vector<int>> distances;
vector<int> tree_at;
vector<bool> asked;

bool find_pole(int tree, int limit) {
    for (int pole = 0; pole < b; pole++) {
        if (asked[pole] || distances[tree][pole] > limit) continue;
        asked[pole] = true;
        if (tree_at[pole] == -1 || find_pole(tree_at[pole], limit)) {
            tree_at[pole] = tree;
            return true;
        }
    }
    return false;
}

bool enough(int limit) {
    tree_at.assign(b, -1);
    int ropes = 0;
    for (int tree = 0; tree < a; tree++) {
        asked.assign(b, false);
        ropes += find_pole(tree, limit);
    }
    return ropes >= k;
}

int main() {
    cin >> a >> b >> k;
    vector<pair<int, int>> trees(a), poles(b);
    for (auto& [x, y] : trees) cin >> x >> y;
    for (auto& [x, y] : poles) cin >> x >> y;
    vector<int> limits;
    for (auto [x, y] : trees) {
        distances.push_back({});
        for (auto [u, v] : poles) {
            int squared = (x - u) * (x - u) + (y - v) * (y - v);
            distances.back().push_back(squared);
            limits.push_back(squared);
        }
    }
    sort(limits.begin(), limits.end());
    cout << *partition_point(limits.begin(), limits.end(), [](int limit) { return !enough(limit); }) << "\n";
}
