#include <algorithm>
#include <functional>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> top(n + 1), group(n + 1);
    vector<long long> many(n + 1, 1);
    for (int hut = 1; hut <= n; hut++) cin >> top[hut];
    iota(group.begin(), group.end(), 0);

    vector<tuple<int, int, int>> trails;
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        trails.push_back({max(top[a], top[b]), a, b});
    }
    sort(trails.begin(), trails.end());

    auto find = [&](int hut) {
        while (group[hut] != hut) hut = group[hut] = group[group[hut]];
        return hut;
    };

    long long pairs = 0;
    for (auto [level, a, b] : trails) {
        int high = find(a), low = find(b);
        if (top[high] < top[low]) swap(high, low);
        if (top[high] == top[low]) {
            pairs += many[high] * many[low];
            many[high] += many[low];
        }
        group[low] = high;
    }
    cout << pairs << "\n";
}
