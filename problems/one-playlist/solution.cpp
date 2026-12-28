#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int k, n, m;
    cin >> k >> n >> m;
    vector<int> minutes(k + 1), first(n), second(m);
    for (int song = 1; song <= k; song++) cin >> minutes[song];
    int both = 0;
    for (int &song : first) {
        cin >> song;
        both += minutes[song];
    }
    for (int &song : second) {
        cin >> song;
        both += minutes[song];
    }

    vector<vector<int>> saved(n + 1, vector<int>(m + 1));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (first[i - 1] == second[j - 1]) saved[i][j] = saved[i - 1][j - 1] + minutes[first[i - 1]];
            else saved[i][j] = max(saved[i - 1][j], saved[i][j - 1]);
        }
    }

    cout << both - saved[n][m] << '\n';
}
