#include <bits/stdc++.h>
using namespace std;

long long k;
vector<vector<pair<int, long long>>> near;
vector<char> removed;
vector<int> parent, size_of;
vector<long long> distance_to;

vector<int> walk(int start, long long first) {
    vector<int> order{start};
    parent[start] = 0;
    distance_to[start] = first;
    for (size_t i = 0; i < order.size(); i++) {
        int house = order[i];
        for (const auto &[next, length] : near[house]) {
            if (removed[next] || next == parent[house]) continue;
            parent[next] = house;
            distance_to[next] = distance_to[house] + length;
            order.push_back(next);
        }
    }
    return order;
}

long long count_pairs(int start, long long first) {
    vector<long long> sorted;
    for (int house : walk(start, first)) sorted.push_back(distance_to[house]);
    sort(sorted.begin(), sorted.end());
    long long pairs = 0;
    for (size_t low = 0, high = sorted.size() - 1; low < high;) {
        if (sorted[low] + sorted[high] <= k) pairs += (long long)(high - low++);
        else high--;
    }
    return pairs;
}

int centre(int start) {
    vector<int> order = walk(start, 0);
    for (int house : order) size_of[house] = 1;
    for (size_t i = order.size() - 1; i > 0; i--) {
        if (2 * size_t(size_of[order[i]]) >= order.size()) return order[i];
        size_of[parent[order[i]]] += size_of[order[i]];
    }
    return start;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> k;
    near.resize(n + 1);
    removed.resize(n + 1);
    parent.resize(n + 1);
    size_of.resize(n + 1);
    distance_to.resize(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        long long length;
        cin >> a >> b >> length;
        near[a].push_back({b, length});
        near[b].push_back({a, length});
    }
    long long pairs = 0;
    vector<int> parts{1};
    while (!parts.empty()) {
        int middle = centre(parts.back());
        parts.pop_back();
        pairs += count_pairs(middle, 0);
        removed[middle] = 1;
        for (const auto &[next, length] : near[middle]) {
            if (removed[next]) continue;
            pairs -= count_pairs(next, length);
            parts.push_back(next);
        }
    }
    cout << pairs << '\n';
}
