#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<int> opening(n + 1);
    for (int i = 0; i < n; i++) {
        int station;
        cin >> station;
        opening[station] = i;
    }

    const long long NONE = 1e15;
    vector<vector<long long>> time(n, vector<long long>(n, NONE));
    for (int i = 0; i < n; i++) time[i][i] = 0;
    for (int i = 0; i < m; i++) {
        long long a, b, t;
        cin >> a >> b >> t;
        a = opening[a];
        b = opening[b];
        time[a][b] = time[b][a] = min(time[a][b], t);
    }

    for (int stop = 0; stop < n; stop++) {
        for (int a = 0; a < n; a++) {
            for (int b = 0; b < n; b++) time[a][b] = min(time[a][b], time[a][stop] + time[stop][b]);
        }
        long long slowest = 0;
        for (int a = 0; a <= stop; a++) {
            for (int b = 0; b < a; b++) slowest = max(slowest, time[a][b]);
        }
        cout << (slowest == NONE ? -1 : slowest) << (stop + 1 < n ? ' ' : '\n');
    }
}
