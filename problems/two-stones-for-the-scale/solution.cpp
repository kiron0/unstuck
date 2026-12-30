#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    unordered_map<int, int> first;
    first.reserve(size_t(n) * 2);
    for (int i = 1; i <= n; i++) {
        int stone;
        cin >> stone;
        auto partner = first.find(t - stone);
        if (partner != first.end()) {
            cout << partner->second << ' ' << i << '\n';
            return 0;
        }
        first.emplace(stone, i);
    }
    cout << "0 0\n";
}
