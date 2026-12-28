#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    auto setting = [](int wish) { return 2 * (abs(wish) - 1) + (wish > 0); };
    vector<vector<int>> forces(2 * n);
    while (m--) {
        int a, b;
        cin >> a >> b;
        int one = setting(a), other = setting(b);
        forces[one ^ 1].push_back(other);
        forces[other ^ 1].push_back(one);
    }

    vector<int> state(n, -1);
    auto works = [&](int first) {
        vector<int> changed = {first};
        state[first >> 1] = first & 1;
        for (size_t i = 0; i < changed.size(); i++) {
            for (int next : forces[changed[i]]) {
                int& lamp = state[next >> 1];
                if (lamp == 1 - (next & 1)) {
                    for (int set : changed) state[set >> 1] = -1;
                    return false;
                }
                if (lamp >= 0) continue;
                lamp = next & 1;
                changed.push_back(next);
            }
        }
        return true;
    };

    for (int lamp = 0; lamp < n; lamp++) {
        if (state[lamp] < 0 && !works(2 * lamp) && !works(2 * lamp + 1)) {
            cout << "-1\n";
            return 0;
        }
    }

    for (int lamp : state) cout << lamp;
    cout << '\n';
}
