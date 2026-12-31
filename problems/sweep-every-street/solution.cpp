#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long none = 1e15;
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> distance(n + 1, vector<long long>(n + 1, none));
    for (int i = 1; i <= n; i++) distance[i][i] = 0;
    vector<int> ends(n + 1);
    long long total = 0;
    while (m--) {
        int a, b;
        long long length;
        cin >> a >> b >> length;
        total += length;
        ends[a]++;
        ends[b]++;
        distance[a][b] = distance[b][a] = min(distance[a][b], length);
    }
    for (int over = 1; over <= n; over++)
        for (int from = 1; from <= n; from++)
            for (int to = 1; to <= n; to++)
                distance[from][to] = min(distance[from][to], distance[from][over] + distance[over][to]);

    vector<int> odd;
    for (int i = 1; i <= n; i++)
        if (ends[i] % 2) odd.push_back(i);
    int k = (int)odd.size();
    vector<long long> extra(1 << k, none);
    extra[0] = 0;
    for (int set = 1; set < 1 << k; set++) {
        int first = 31 - __builtin_clz((unsigned)set);
        for (int partner = 0; partner < first; partner++) {
            if (!(set >> partner & 1)) continue;
            long long rest = extra[set ^ (1 << first) ^ (1 << partner)];
            extra[set] = min(extra[set], rest + distance[odd[first]][odd[partner]]);
        }
    }
    cout << total + extra.back() << '\n';
}
