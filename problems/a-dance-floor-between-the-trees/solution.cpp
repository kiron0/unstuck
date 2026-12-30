#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int most = 5000;
    int n;
    cin >> n;
    vector<pair<int, int>> trees(n);
    vector<bitset<most + 1>> places(most + 1);
    for (auto &[x, y] : trees) {
        cin >> x >> y;
        places[x][y] = true;
    }
    auto tree = [&](int x, int y) {
        return x >= 0 && y >= 0 && x <= most && y <= most && places[x][y];
    };
    int squares = 0, largest = 0;
    for (const auto &[x, y] : trees) {
        for (const auto &[right, top] : trees) {
            int dx = right - x, dy = top - y;
            if (dx <= 0 || dy < 0) continue;
            if (!tree(x - dy, y + dx) || !tree(right - dy, top + dx)) continue;
            squares++;
            largest = max(largest, dx * dx + dy * dy);
        }
    }
    cout << squares << ' ' << largest << '\n';
}
