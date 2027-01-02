#include <algorithm>
#include <bitset>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int j, m;
    cin >> j >> m;
    vector<int> jars(j), wishes(m);
    for (int& sweets : jars) cin >> sweets;
    for (int& wish : wishes) cin >> wish;
    int all = (1 << m) - 1;
    vector<int> wanted(all + 1);
    for (int group = 1; group <= all; group++) {
        for (int child = 0; child < m; child++) {
            if (group >> child & 1) wanted[group] += wishes[child];
        }
    }
    vector<char> possible(all + 1);
    possible[0] = 1;
    for (int sweets : jars) {
        vector<char> before = possible;
        for (int group = 0; group <= all; group++) {
            if (!before[group]) continue;
            int others = all - group;
            for (int part = others; part > 0; part = (part - 1) & others) {
                if (wanted[part] <= sweets) possible[group | part] = 1;
            }
        }
    }
    int best = 0;
    for (int group = 0; group <= all; group++) {
        if (possible[group]) best = max(best, int(bitset<10>(group).count()));
    }
    cout << best << "\n";
}
