#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    string banner;
    cin >> n >> banner;
    vector<string> papers(n);
    for (string &paper : papers) cin >> paper;

    int m = static_cast<int>(banner.size());
    int full = (1 << m) - 1;
    vector<int> papersFor(full + 1, -1);
    queue<int> sets;
    papersFor[0] = 0;
    sets.push(0);
    while (!sets.empty() && papersFor[full] < 0) {
        int current = sets.front();
        sets.pop();
        for (const string &paper : papers) {
            int next = current;
            for (char letter : paper) {
                for (int i = 0; i < m; i++) {
                    if (banner[i] != letter || (next >> i & 1)) continue;
                    next |= 1 << i;
                    break;
                }
            }
            if (papersFor[next] >= 0) continue;
            papersFor[next] = papersFor[current] + 1;
            sets.push(next);
        }
    }
    cout << papersFor[full] << '\n';
}
