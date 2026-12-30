#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<int> heights(n * m), parent(n * m + 1), sizes(n * m + 1, 1);
    for (int& height : heights) cin >> height;
    iota(parent.begin(), parent.end(), 0);
    auto find = [&](int cell) {
        while (parent[cell] != cell) cell = parent[cell] = parent[parent[cell]];
        return cell;
    };

    const int outside = n * m;
    vector<int> order(n * m);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int one, int other) { return heights[one] < heights[other]; });

    vector<bool> under(n * m);
    long long water = 0, wet = 0, level = 0;
    auto join = [&](int one, int other) {
        one = find(one);
        other = find(other);
        if (one == other) return;
        if (one == find(outside)) swap(one, other);
        if (other == find(outside)) wet -= sizes[one];
        parent[one] = other;
        sizes[other] += sizes[one];
    };
    for (int cell : order) {
        water += wet * (heights[cell] - level);
        level = heights[cell];
        under[cell] = true;
        wet++;
        int row = cell / m, column = cell % m;
        for (auto [r, c] : {pair{row - 1, column}, {row + 1, column}, {row, column - 1}, {row, column + 1}}) {
            if (r < 0 || r == n || c < 0 || c == m) join(cell, outside);
            else if (under[r * m + c]) join(cell, r * m + c);
        }
    }
    cout << water << '\n';
}
