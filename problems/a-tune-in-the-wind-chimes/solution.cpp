#include <bits/stdc++.h>
using namespace std;

int main() {
    string notes, tune;
    cin >> notes >> tune;
    int n = notes.size(), m = tune.size();
    vector<int> latest(m + 1);
    int first = 0, shortest = n + 1;
    for (int i = 1; i <= n; i++) {
        latest[0] = i;
        for (int heard = m; heard > 0; heard--) {
            if (tune[heard - 1] == notes[i - 1]) latest[heard] = latest[heard - 1];
        }
        if (latest[m] && i - latest[m] + 1 < shortest) {
            shortest = i - latest[m] + 1;
            first = latest[m];
        }
    }
    if (first) cout << first << ' ' << first + shortest - 1 << '\n';
    else cout << "none\n";
}
