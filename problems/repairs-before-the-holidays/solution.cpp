#include <algorithm>
#include <bitset>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> before(n);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        before[b - 1] |= 1 << (a - 1);
    }

    int full = (1 << n) - 1;
    vector<int> sizes(full + 1);
    for (int set = 1; set <= full; set++) sizes[set] = sizes[set >> 1] + (set & 1);

    vector<bool> seen(full + 1);
    vector<int> wave = {0};
    int days = 0;
    while (!seen[full]) {
        vector<int> next;
        for (int done : wave) {
            int jobs = 0;
            for (int job = 0; job < n; job++) {
                bool ready = (done & before[job]) == before[job];
                if (ready && !(done >> job & 1)) jobs |= 1 << job;
            }
            int count = min(k, sizes[jobs]);
            for (int part = jobs; part > 0; part = (part - 1) & jobs) {
                if (sizes[part] != count || seen[done | part]) continue;
                seen[done | part] = true;
                next.push_back(done | part);
            }
        }
        wave = next;
        days++;
    }
    cout << days << "\n";
}
