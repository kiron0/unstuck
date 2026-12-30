#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> keys(n + 1);
    for (int i = 1; i <= n; i++) {
        int count;
        cin >> count;
        keys[i].resize(count);
        for (int &key : keys[i]) cin >> key;
    }
    vector<bool> found(n + 1);
    vector<int> open{1};
    found[0] = found[1] = true;
    for (size_t i = 0; i < open.size(); i++) {
        for (int key : keys[open[i]]) {
            if (found[key]) continue;
            found[key] = true;
            open.push_back(key);
        }
    }
    auto locked = find(found.begin(), found.end(), false);
    cout << open.size() << ' ' << (locked == found.end() ? 0 : locked - found.begin()) << '\n';
}
