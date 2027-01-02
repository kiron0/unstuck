#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> height(n + 2), sums(n + 1), total(n + 2);
    for (int i = 1; i <= n; i++) {
        cin >> height[i];
        sums[i] = sums[i - 1] + height[i];
    }
    const int levels = 18;
    vector<vector<int>> jump(levels, vector<int>(n + 2, n + 1));
    for (int i = n; i >= 1; i--) {
        int higher = i + 1;
        while (higher <= n && height[higher] <= height[i]) higher = jump[0][higher];
        jump[0][i] = higher;
        total[i] = height[i] * (higher - i) + total[higher];
        for (int k = 1; k < levels; k++) jump[k][i] = jump[k - 1][jump[k - 1][i]];
    }
    while (q--) {
        int a, b;
        cin >> a >> b;
        int last = a;
        for (int k = levels - 1; k >= 0; k--)
            if (jump[k][last] <= b) last = jump[k][last];
        cout << total[a] - total[last] + height[last] * (b - last + 1) - (sums[b] - sums[a - 1]) << "\n";
    }
}
