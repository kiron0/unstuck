#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p, k;
    cin >> n >> p >> k;
    vector<vector<int>> people(n, vector<int>(p + 1));
    for (auto& person : people) {
        for (int& points : person) cin >> points;
    }
    sort(people.rbegin(), people.rend());
    const long long none = -1e18;
    vector<long long> best(1 << p, none);
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int group = (1 << p) - 1; group >= 0; group--) {
            int size = 0;
            for (int role = 0; role < p; role++) size += group >> role & 1;
            long long total = best[group] + (i - size < k ? people[i][0] : 0);
            for (int role = 0; role < p; role++) {
                if (group >> role & 1) total = max(total, best[group ^ (1 << role)] + people[i][role + 1]);
            }
            best[group] = total;
        }
    }
    cout << best.back() << "\n";
}
