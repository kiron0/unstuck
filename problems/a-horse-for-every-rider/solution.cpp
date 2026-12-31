#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, p;
    cin >> n >> m >> p;
    vector<vector<int>> wishes(n + 1);
    while (p--) {
        int rider, horse;
        cin >> rider >> horse;
        wishes[rider].push_back(horse);
    }

    vector<int> horseOf(n + 1), riderOf(m + 1), level(n + 1);
    vector<size_t> at(n + 1);

    auto setLevels = [&] {
        fill(level.begin(), level.end(), -1);
        vector<int> open;
        for (int rider = 1; rider <= n; rider++) {
            if (horseOf[rider]) continue;
            level[rider] = 0;
            open.push_back(rider);
        }
        for (size_t i = 0; i < open.size(); i++) {
            int rider = open[i];
            for (int horse : wishes[rider]) {
                int other = riderOf[horse];
                if (!other || level[other] >= 0) continue;
                level[other] = level[rider] + 1;
                open.push_back(other);
            }
        }
    };

    auto findChain = [&](int start) {
        vector<int> chain = {start};
        while (!chain.empty()) {
            int rider = chain.back();
            if (at[rider] == wishes[rider].size()) {
                chain.pop_back();
                continue;
            }
            int other = riderOf[wishes[rider][at[rider]++]];
            if (!other) {
                for (int changed : chain) {
                    horseOf[changed] = wishes[changed][at[changed] - 1];
                    riderOf[horseOf[changed]] = changed;
                }
                return true;
            }
            if (level[other] == level[rider] + 1) chain.push_back(other);
        }
        return false;
    };

    int pairs = 0;
    for (int found = 1; found > 0; pairs += found) {
        setLevels();
        fill(at.begin(), at.end(), 0);
        found = 0;
        for (int rider = 1; rider <= n; rider++)
            if (level[rider] == 0 && findChain(rider)) found++;
    }
    cout << pairs << '\n';
}
